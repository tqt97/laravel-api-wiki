---
id: catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text
title: text()
summary: "Tra cứu text(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, text]
related: [catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer]
updated: 2026-12-02
---
# text()

## Bản chất

`text()` là API được tách riêng từ bài **Macros, contracts và Laravel Prompts**. Context nguồn: **Contract seam / Prompt input**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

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

## Khi dùng

Dùng trong interactive command; cung cấp option/env equivalent và `--no-interaction` policy cho CI/scheduler.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Macroable::macro()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro)
- [Macroable::mixin()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin)
- [InvoiceRenderer](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md`.
- Bài nguồn: **Macros, contracts và Laravel Prompts**; context: **Contract seam / Prompt input**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
