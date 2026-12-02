---
id: topic-13-frontend-and-extensibility-package-macros-contracts-and-prompts
title: Macros, contracts và Laravel Prompts
summary: "Bài viết chuyên sâu về Macros, contracts và Laravel Prompts: mental model, trade-off, API liên quan và giới hạn áp dụng."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, article, frontend-and-extensibility]
related: [topic-13-frontend-and-extensibility-prompts-and-cli, topic-13-frontend-and-extensibility-vite-blade-and-frontend-adapters, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text]
updated: 2026-12-02
---
# Macros, contracts và Laravel Prompts

## Bảng tổng quan API

| API | Contract | Rủi ro chính |
| --- | --- | --- |
| `Macroable::macro()` | Thêm một method runtime vào class | Global collision, load order, static analysis |
| `Macroable::mixin()` | Đăng ký nhóm macro từ object | Reflection/replace policy và method visibility |
| Contract interface | Capability seam cho consumer/adapter | Interface không tự định nghĩa latency/retry/consistency |
| `text()` / `ask()` | Nhập text interactive | TTY/non-interactive và validation |
| `secret()` | Nhập secret không echo | Không log/serialize; CI cần secret source khác |

## Runtime extension

#### `Macroable::macro()`

```php
Str::macro('maskId', function (string $id): string {
    return substr($id, 0, 4).'…';
});

$masked = Str::maskId('usr_123456');
// Output: usr_…; method tồn tại sau khi provider đăng ký macro.
```

**Bản chất.** `macro()` gắn callable vào class dùng `Macroable`; method được gọi qua `__call`/`__callStatic`. Đây là extension global trong process, không phải dependency injection theo consumer.

**Khi dùng.** Dùng cho vocabulary nhỏ, ổn định và có ownership rõ; đăng ký trong provider/package boot và giữ return/type contract giống method native.

> [!WARNING]
> Macro trùng tên có thể ghi đè behavior hoặc phụ thuộc provider load order. Test boot context, collision và package không được load; không dùng macro để che domain service lớn.

#### `Macroable::mixin()`

```php
final class MoneyMacros
{
    public function asMinor(): Closure
    {
        return fn (Money $money): int => $money->minor;
    }
}

Money::mixin(new MoneyMacros(), replace: false);
// Output: macro từ mixin được đăng ký; method hiện hữu không bị thay với replace=false.
```

**Bản chất.** `mixin()` đăng ký nhiều macro từ public methods của object mixin. `replace` quyết định có ghi đè method/macro đã tồn tại hay không.

**Khi dùng.** Dùng khi package sở hữu một nhóm behavior liên quan và muốn đăng ký nhất quán.

> [!NOTE]
> Reflection/method visibility và replace policy là một phần contract. Contract test phải kiểm tra method nào được đăng ký và behavior khi provider boot hai lần.

## Contract seam

#### `InvoiceRenderer` contract interface

```php
interface InvoiceRenderer
{
    public function render(Invoice $invoice): RenderedInvoice;
}

final class InvoiceService
{
    public function __construct(private InvoiceRenderer $renderer) {}
}
// Output: consumer phụ thuộc capability; implementation có thể là HTML, PDF hoặc fake.
```

**Bản chất.** Interface là seam type-level giữa consumer và adapter. Signature chỉ mô tả shape; latency, retry, transaction, consistency và resource ownership phải nằm trong contract docs/test.

**Khi dùng.** Đặt contract ở phía consumer cần capability, bind implementation tại composition root và viết contract test cho mọi adapter.

> [!IMPORTANT]
> Hai implementation cùng satisfy interface vẫn có thể khác semantics. Test invariant caller thực sự dựa vào: duplicate, timeout, idempotency, encoding và failure mapping.

## Prompt input

#### `text()` và `ask()`

```php
$name = text('Tên package?', default: 'acme/core');
$name = trim($name);
if ($name === '') {
    throw new InvalidArgumentException('Package name is required.');
}
// Output: string đã nhập/giá trị mặc định; validation và exit policy do command quyết định.
```

**Bản chất.** `text()`/`ask()` là input adapter đọc text từ TTY, có default/validation callback tùy API. Chúng không phải domain validation hoặc config source duy nhất.

**Khi dùng.** Dùng trong interactive command; cung cấp option/env equivalent và `--no-interaction` policy cho CI/scheduler.

> [!WARNING]
> Command có thể chạy không có TTY. Test non-interactive, empty input, validation retry và exit code; không để prompt là hidden requirement trước mutation/deploy.

#### `secret()`

```php
$token = secret('API token:');
if ($token === '') {
    $this->error('Token is required.');
    return self::INVALID;
}
// Output: token nhập không echo; giá trị không được đưa vào output/log/exception context.
```

**Bản chất.** `secret()` đọc input không echo trên terminal; nó không mã hóa, lưu trữ, rotate hoặc tự redact mọi log của command.

**Khi dùng.** Dùng cho credential nhập thủ công; CI nên lấy từ env/secret manager/option được quản lý.

> [!IMPORTANT]
> Không truyền token trong process argument hoặc exception message. Test empty input, non-TTY fallback và redaction của log/error path.

## Flow tham khảo

```php
Str::macro('maskId', fn (string $id) => substr($id, 0, 4).'…');

$masked = Str::maskId($id);
// Output: macro được gọi sau provider boot; collision/version policy phải được kiểm soát.
```

Package nên sở hữu registration, contract test và rollback strategy cho macro. Consumer không nên phụ thuộc macro nếu package chưa được boot trong context đó.

## So sánh để chọn API

| Tình huống | Chọn | Vì sao không chọn API khác |
| --- | --- | --- |
| Một behavior nhỏ dùng chung | `macro()` | Global surface và collision vẫn phải kiểm soát |
| Nhiều macro cùng ownership | `mixin()` | Replace/reflection policy phức tạp hơn |
| Adapter cần capability seam | Contract interface | Interface không tự đảm bảo non-functional behavior |
| Dependency cần trace/test | Constructor injection | Rõ hơn macro/service locator |
| Text interactive | `text()`/`ask()` | Cần non-interactive fallback |
| Credential nhập tay | `secret()` | Không tự lưu/rotate/redact ngoài terminal |

## Giới hạn bằng chứng

- **Static evidence:** macro, mixin, contract và prompt card được đối chiếu với rule và Laravel docs.
- **Chưa có runtime evidence:** chưa chạy provider boot order, package discovery, collision, TTY/CI hoặc secret redaction trên process log thật.
- **Khi tích hợp:** test registration idempotency, collision, adapter contract, non-TTY, exit code, output redaction và package load failure.

## Tham khảo

- [Laravel Macros](https://laravel.com/docs/13.x/helpers#macros)
- [Laravel Prompts](https://laravel.com/docs/13.x/prompts)
- [Contracts](https://laravel.com/docs/13.x/contracts)
- Quy ước nguồn và version của repo

## API liên quan

- [Laravel Prompts và CLI ergonomics](./topic-13-frontend-and-extensibility-prompts-and-cli)
- [Vite, Blade và frontend adapters](./topic-13-frontend-and-extensibility-vite-blade-and-frontend-adapters)
- [Macroable::macro()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro)
- [Macroable::mixin()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin)
- [InvoiceRenderer](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer)
- [text()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md`.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Nội dung và snippet được giữ từ catalog, chưa chạy trong ứng dụng này trừ khi bài ghi rõ bằng chứng runtime.
- Bài viết này là lớp tổng quan; các API đơn được tách riêng và được liên kết trong matrix.
