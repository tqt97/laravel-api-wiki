---
id: catalog-01-eloquent-database-pagination-and-query-navigation-fragment-results
title: fragment('results')
summary: "Tra cứu fragment('results'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, fragment-results]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# fragment('results')

## Bản chất

`fragment('results')` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$url = User::query()->paginate(25)->fragment('results')->url(2);
// Output: URL trang 2 kết thúc bằng #results.
```

**Bản chất.** `fragment()` chỉ nối phần `#fragment` vào URL; browser dùng nó để điều hướng trong document và server không nhận fragment trong HTTP request.

**Khi dùng.** Dùng cho UX scroll tới vùng kết quả; không kỳ vọng fragment thay đổi query hoặc được gửi lên server.

> [!NOTE]
> Server nhận query string nhưng không nhận phần `#results`; state này chỉ tồn tại trong browser sau navigation. Không đặt tenant, token hoặc quyết định authorization trong fragment.

## Khi dùng

Dùng cho UX scroll tới vùng kết quả; không kỳ vọng fragment thay đổi query hoặc được gửi lên server.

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
