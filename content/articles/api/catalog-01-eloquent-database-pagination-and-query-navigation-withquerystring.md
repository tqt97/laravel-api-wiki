---
id: catalog-01-eloquent-database-pagination-and-query-navigation-withquerystring
title: withQueryString()
summary: "Tra cứu withQueryString(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withquerystring]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# withQueryString()

## Bản chất

`withQueryString()` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$page = User::query()->paginate(25)->withQueryString();
// Output: links giữ toàn bộ query string hiện tại; lọc secret trước khi render nếu cần.
```

**Bản chất.** `withQueryString()` sao chép toàn bộ query string hiện tại vào pagination links. Đây là tiện ích URL, không phải allowlist filter và không nên được dùng nguyên trạng khi request chứa secret/token.

**Khi dùng.** Dùng để giữ filter hiện tại trong link; allowlist/loại bỏ token nhạy cảm trước khi đưa query string vào URL.

> [!NOTE]
> Copy toàn bộ query string dễ làm lộ token/filter nội bộ; allowlist tham số trước khi render links.

## Khi dùng

Dùng để giữ filter hiện tại trong link; allowlist/loại bỏ token nhạy cảm trước khi đưa query string vào URL.

## Khi không dùng

Đây là tiện ích URL, không phải allowlist filter và không nên được dùng nguyên trạng khi request chứa secret/token.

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
