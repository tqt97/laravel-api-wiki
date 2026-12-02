---
id: catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-secret
title: secret()
summary: "Tra cứu secret(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, secret]
related: [catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer]
updated: 2026-12-02
---
# secret()

## Bản chất

`secret()` là API được tách riêng từ bài **Macros, contracts và Laravel Prompts**. Context nguồn: **Contract seam / Prompt input**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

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

## Khi dùng

Dùng cho credential nhập thủ công; CI nên lấy từ env/secret manager/option được quản lý.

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
