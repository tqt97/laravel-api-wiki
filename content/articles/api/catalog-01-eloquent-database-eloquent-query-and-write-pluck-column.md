---
id: catalog-01-eloquent-database-eloquent-query-and-write-pluck-column
title: pluck('column')
summary: "Tra cứu pluck('column'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, pluck-column]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# pluck('column')

## Bản chất

`pluck('column')` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ids = User::query()->where('active', true)->pluck('id');
// Output: Collection scalar; không hydrate User.
```

**Bản chất.** `pluck()` chỉ hydrate danh sách scalar/key-value thay vì model đầy đủ, nhưng vẫn materialize toàn bộ result vào Collection trước khi trả về.

**Khi dùng.** Dùng cho danh sách key/value nhỏ hoặc đã chunk; không giữ Collection khổng lồ trong memory.

> [!NOTE]
> `pluck()` không hydrate model nhưng vẫn materialize toàn bộ scalar result; chunk hoặc cursor nếu danh sách rất lớn.

## Khi dùng

Dùng cho danh sách key/value nhỏ hoặc đã chunk; không giữ Collection khổng lồ trong memory.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
