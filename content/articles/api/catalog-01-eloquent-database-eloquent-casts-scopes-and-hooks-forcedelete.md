---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-forcedelete
title: forceDelete()
summary: "Tra cứu forceDelete(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, forcedelete]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# forceDelete()

## Bản chất

`forceDelete()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$deleted = Post::onlyTrashed()->whereKey($postId)->firstOrFail();
$deleted->forceDelete();
// Output: row bị xóa vật lý; soft-delete restore không thể khôi phục nữa.
```

**Bản chất.** `forceDelete()` bỏ qua soft-delete và xóa row khỏi database theo delete lifecycle của model.

**Khi dùng.** Chỉ dùng sau retention/policy check và khi đã có kế hoạch xử lý child rows, object storage, search index và audit.

> [!WARNING]
> `forceDelete()` không rollback side effect ngoài DB; cần cleanup/outbox và test orphan nếu domain có dữ liệu liên kết.

## Khi dùng

Chỉ dùng sau retention/policy check và khi đã có kế hoạch xử lý child rows, object storage, search index và audit.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Global scope / Soft delete**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
