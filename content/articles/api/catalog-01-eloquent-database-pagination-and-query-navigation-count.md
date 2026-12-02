---
id: catalog-01-eloquent-database-pagination-and-query-navigation-count
title: COUNT(*)
summary: "Tra cứu COUNT(*): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, count]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage]
updated: 2026-12-02
---
# COUNT(*)

## Bản chất

`COUNT(*)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Bảng tổng quan API / Ba chiến lược pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$total = User::query()->where('active', true)->count();
// Output: integer COUNT(*) riêng; không tạo paginator hay links.
```

**Bản chất.** `count()` là aggregate query độc lập; nó trả một scalar tại thời điểm chạy và không mang theo item, page link hay cursor state.

**Khi dùng.** Dùng khi client thật sự cần total; nếu chỉ cần next/previous, simplePaginate() tránh count.

> [!NOTE]
> `count()` chạy riêng với query lấy page; trên filter join lớn nó có thể trở thành bottleneck dù page query nhanh, nên cache/approximation phải có contract riêng.

## Khi dùng

Dùng khi client thật sự cần total; nếu chỉ cần next/previous, simplePaginate() tránh count.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [paginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage)
- [simplePaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage)
- [cursorPaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Bảng tổng quan API / Ba chiến lược pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
