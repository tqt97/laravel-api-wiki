---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-model-shouldbestrict
title: Model::shouldBeStrict()
summary: "Tra cứu Model::shouldBeStrict(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-shouldbestrict]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# Model::shouldBeStrict()

## Bản chất

`Model::shouldBeStrict()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **`withAttributes` / Mass assignment và strictness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Model::shouldBeStrict(! app()->isProduction());
// Output: local/test có thể throw hoặc report khi discarded attribute, lazy loading hay missing attribute xảy ra.
```

**Bản chất.** `shouldBeStrict()` bật các guard phát hiện lỗi programming theo cấu hình môi trường; nó không tự sửa dữ liệu hoặc validation.

**Khi dùng.** Bật ở test/local để phát hiện contract sai trước production; chọn handler production không làm hỏng response ngoài ý muốn.

> [!NOTE]
> Strictness thay đổi failure behavior theo environment; test cả path production nếu ứng dụng có handler khác cho violation.

## Khi dùng

Bật ở test/local để phát hiện contract sai trước production; chọn handler production không làm hỏng response ngoài ý muốn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **`withAttributes` / Mass assignment và strictness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
