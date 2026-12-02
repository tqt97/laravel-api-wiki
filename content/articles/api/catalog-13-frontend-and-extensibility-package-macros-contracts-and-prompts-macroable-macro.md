---
id: catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-macro
title: Macroable::macro()
summary: "Tra cứu Macroable::macro(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Frontend & Extensibility
language: PHP
source: Laravel Framework 13.x / api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, frontend-and-extensibility, macroable-macro]
related: [catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer, catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text]
updated: 2026-12-02
---
# Macroable::macro()

## Bản chất

`Macroable::macro()` là API được tách riêng từ bài **Macros, contracts và Laravel Prompts**. Context nguồn: **Bảng tổng quan API / Runtime extension**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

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

## Khi dùng

Dùng cho vocabulary nhỏ, ổn định và có ownership rõ; đăng ký trong provider/package boot và giữ return/type contract giống method native.

## Khi không dùng

Test boot context, collision và package không được load; không dùng macro để che domain service lớn.

## API liên quan

- [Macroable::mixin()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-macroable-mixin)
- [InvoiceRenderer](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-invoicerenderer)
- [text()](./catalog-13-frontend-and-extensibility-package-macros-contracts-and-prompts-text)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/13-frontend-and-extensibility/package-macros-contracts-and-prompts.md`.
- Bài nguồn: **Macros, contracts và Laravel Prompts**; context: **Bảng tổng quan API / Runtime extension**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
