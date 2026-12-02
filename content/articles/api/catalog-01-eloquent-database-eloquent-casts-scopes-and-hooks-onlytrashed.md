---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-onlytrashed
title: onlyTrashed()
summary: "Tra cứu onlyTrashed(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, onlytrashed]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# onlyTrashed()

## Bản chất

`onlyTrashed()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$deleted = Post::onlyTrashed()->whereKey($postId)->firstOrFail();
// Output: chỉ row có deleted_at khác NULL được chọn; row active không match.
```

**Bản chất.** `onlyTrashed()` thay soft-delete scope bằng điều kiện chỉ lấy row đã xóa mềm.

**Khi dùng.** Dùng cho restore queue, recycle bin hoặc retention report; authorization vẫn phải kiểm tra riêng.

> [!NOTE]
> Nếu row không match, `firstOrFail()` trả not-found dù row active có thể tồn tại; chọn `withTrashed()` nếu UI cần phân biệt hai trạng thái.

## Khi dùng

Dùng cho restore queue, recycle bin hoặc retention report; authorization vẫn phải kiểm tra riêng.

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
