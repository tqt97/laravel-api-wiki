---
id: catalog-01-eloquent-database-eloquent-query-and-write-withcount-comments
title: withCount('comments')
summary: "Tra cứu withCount('comments'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withcount-comments]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# withCount('comments')

## Bản chất

`withCount('comments')` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()->withCount('comments')->get(['id', 'title']);
// Output: mỗi model có comments_count; relation comments chưa được hydrate.
```

**Bản chất.** `withCount('comments')` thêm aggregate `comments_count` vào select/subquery; nó không nạp các comment model.

**Khi dùng.** Dùng cho badge/count hoặc sort theo aggregate; dùng constrained count khi chỉ tính subset.

> [!NOTE]
> `withCount()` là aggregate query; nếu cần lọc theo trạng thái, dùng `withCount(['comments as approved_comments_count' => fn ($q) => $q->where('approved', true)])`.

## Khi dùng

Dùng cho badge/count hoặc sort theo aggregate; dùng constrained count khi chỉ tính subset.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
