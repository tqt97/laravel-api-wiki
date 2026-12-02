---
id: catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage
title: simplePaginate($perPage)
summary: "Tra cứu simplePaginate($perPage): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, simplepaginate-perpage]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage]
updated: 2026-12-02
---
# simplePaginate($perPage)

## Bản chất

`simplePaginate($perPage)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Bảng tổng quan API / Ba chiến lược pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()->orderBy('id')->simplePaginate(25);
// Output: paginator có next/previous nhưng không biết total/lastPage.
```

**Bản chất.** `simplePaginate()` vẫn dùng offset nhưng bỏ query `COUNT(*)`; paginator chỉ biết có trang trước/kế tiếp dựa trên tập dữ liệu lấy được.

**Khi dùng.** Dùng khi chỉ cần next/previous và muốn bỏ COUNT query; vẫn cần order ổn định.

> [!NOTE]
> Trang sâu vẫn phải chịu chi phí offset scan/skip. Hãy benchmark trang đầu và trang cuối trên cardinality gần production trước khi chọn `simplePaginate()` cho feed lớn.

> [!NOTE]
> `simplePaginate()` bỏ count nhưng vẫn chịu chi phí offset; trang sâu có thể vẫn phải scan/skip nhiều row.

## Khi dùng

Dùng khi chỉ cần next/previous và muốn bỏ COUNT query; vẫn cần order ổn định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [paginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage)
- [COUNT(*)](./catalog-01-eloquent-database-pagination-and-query-navigation-count)
- [cursorPaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Bảng tổng quan API / Ba chiến lược pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
