---
id: catalog-01-eloquent-database-pagination-and-query-navigation-lastpage
title: lastPage()
summary: "Tra cứu lastPage(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lastpage]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# lastPage()

## Bản chất

`lastPage()` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$last = User::query()->paginate(25)->lastPage();
// Output: số trang cuối theo total/perPage; không có trên simple/cursor semantics.
```

**Bản chất.** `lastPage()` suy ra số trang từ total và per-page của offset paginator. Cursor pagination không có khái niệm page cuối tương đương để tính bằng công thức này.

**Khi dùng.** Dùng để hiển thị page cuối trong offset pagination; không có ý nghĩa với cursor pagination.

> [!NOTE]
> `lastPage()` là phép tính từ total/per-page của length-aware paginator. Cursor paginator không có total contract; nếu code đòi `lastPage()` phải fail rõ hoặc chọn `paginate()` ngay từ query boundary.

## Khi dùng

Dùng để hiển thị page cuối trong offset pagination; không có ý nghĩa với cursor pagination.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [paginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage)
- [COUNT(*)](./catalog-01-eloquent-database-pagination-and-query-navigation-count)
- [simplePaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Tổng số và tính nhất quán / Paginator helpers**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
