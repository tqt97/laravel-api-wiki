---
id: catalog-01-eloquent-database-pagination-and-query-navigation-total
title: total()
summary: "Tra cứu total(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, total]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# total()

## Bản chất

`total()` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$total = User::query()->paginate(25)->total();
// Output: tổng số row của paginator; chỉ có trên paginator có count.
```

**Bản chất.** `total()` đọc total đã được `LengthAwarePaginator` tính trong count query. Nó không phải số item của page hiện tại và không tồn tại với mọi loại paginator.

**Khi dùng.** Dùng trên LengthAwarePaginator khi cần tổng số; không gọi với simple/cursor paginator nếu contract không có count.

> [!NOTE]
> `total()` chỉ có giá trị trên `LengthAwarePaginator`; gọi nó trên `simplePaginate()`/`cursorPaginate()` phải bị loại khỏi code path hoặc được thay bằng `hasMorePages()`, vì hai paginator đó không thực hiện count đầy đủ.

## Khi dùng

Dùng trên LengthAwarePaginator khi cần tổng số; không gọi với simple/cursor paginator nếu contract không có count.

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
