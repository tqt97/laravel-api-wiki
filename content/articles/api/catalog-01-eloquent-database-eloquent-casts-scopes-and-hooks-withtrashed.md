---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-withtrashed
title: withTrashed()
summary: "Tra cứu withTrashed(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withtrashed]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# withTrashed()

## Bản chất

`withTrashed()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::withTrashed()->whereKey($postId)->get();
// Output: query có thể trả cả row active và row soft-deleted.
```

**Bản chất.** `withTrashed()` bỏ global soft-delete filter trong query hiện tại; nó không restore row và không bypass authorization.

**Khi dùng.** Dùng cho admin/audit/reconciliation cần nhìn cả active và deleted row; giữ tenant/policy scope riêng.

> [!WARNING]
> Nếu serialize kết quả của `withTrashed()`, phải phân biệt deleted state để không đưa row đã xóa mềm vào response bình thường.

## Khi dùng

Dùng cho admin/audit/reconciliation cần nhìn cả active và deleted row; giữ tenant/policy scope riêng.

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
