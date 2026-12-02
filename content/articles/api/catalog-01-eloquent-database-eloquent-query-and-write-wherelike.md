---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherelike
title: whereLike
summary: "Tra cứu whereLike: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherelike]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereLike

## Bản chất

`whereLike` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()
    ->whereLike('email', "%{$term}%")
    ->get(['id', 'email']);
// Output: pattern match theo grammar/driver; đây không phải full-text ranking.
```

**Bản chất.** `whereLike()` tạo pattern predicate và có thể nhận `caseSensitive`; collation/grammar của database vẫn quyết định chi tiết. Wildcard `%term%` thường không tận dụng B-tree index như prefix search.

**Khi dùng.** Dùng cho filter text đơn giản với column/sort đã allowlist; dùng full-text index hoặc Scout khi cần ranking, stemming và scale lớn.


`whereLike`/`orWhereLike` và biến thể `whereNotLike`/`orWhereNotLike` cho pattern match qua Query Builder; mặc định không phân biệt hoa thường, có thể yêu cầu `caseSensitive: true`. Case sensitivity vẫn phụ thuộc grammar/collation; Laravel docs hiện ghi tùy chọn này chưa hỗ trợ trên SQL Server. Đây là pattern matching, không phải full-text search: `%term%` thường không tận dụng B-tree index như prefix search, và không có ranking/tokenization. Với truy vấn tìm kiếm lớn, cân nhắc full-text index/Scout theo yêu cầu, đo query plan và kiểm soát wildcard từ input.

> [!NOTE]
> Escape hoặc kiểm soát wildcard từ input theo search contract; không dùng `whereLike()` như cơ chế chống SQL injection thay cho binding.

## Khi dùng

Dùng cho filter text đơn giản với column/sort đã allowlist; dùng full-text index hoặc Scout khi cần ranking, stemming và scale lớn.

## Khi không dùng

> [!NOTE] > Escape hoặc kiểm soát wildcard từ input theo search contract; không dùng `whereLike()` như cơ chế chống SQL injection thay cho binding.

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
