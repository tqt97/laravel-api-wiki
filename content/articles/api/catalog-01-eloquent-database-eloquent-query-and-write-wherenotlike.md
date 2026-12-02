---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherenotlike
title: whereNotLike()
summary: "Tra cứu whereNotLike(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherenotlike]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereNotLike()

## Bản chất

`whereNotLike()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()
    ->whereNotLike('email', '%@blocked.example')
    ->get(['id', 'email']);
// Output: loại các row match pattern; NULL vẫn chịu SQL three-valued logic và có thể không được trả về.
```

**Bản chất.** `whereNotLike()` phủ định pattern predicate của `whereLike()`. Nó không đồng nghĩa “column không có giá trị match” trong mọi trường hợp vì `NULL NOT LIKE pattern` là UNKNOWN trong SQL.

**Khi dùng.** Dùng cho exclusion filter có pattern cố định; nếu NULL phải được coi là không bị chặn, thêm `whereNull()`/predicate tương ứng một cách tường minh.

> [!IMPORTANT]
> Test riêng giá trị match, non-match và `NULL`. Nếu business muốn giữ row NULL, chỉ dùng `whereNotLike()` sẽ làm mất row đó khỏi kết quả.

## Khi dùng

Dùng cho exclusion filter có pattern cố định; nếu NULL phải được coi là không bị chặn, thêm `whereNull()`/predicate tương ứng một cách tường minh.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
