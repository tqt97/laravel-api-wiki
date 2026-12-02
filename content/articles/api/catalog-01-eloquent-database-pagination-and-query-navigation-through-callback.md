---
id: catalog-01-eloquent-database-pagination-and-query-navigation-through-callback
title: through($callback)
summary: "Tra cứu through($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, through-callback]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# through($callback)

## Bản chất

`through($callback)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$page = User::query()->paginate(25)->through(fn (User $user) => UserResource::make($user));
// Output: paginator giữ metadata nhưng item được map qua callback.
```

**Bản chất.** `through()` map từng item sau khi paginator đã có result nhưng giữ lại metadata pagination. Nó không làm giảm số row database đã đọc và không thay thế projection ở query.

**Khi dùng.** Dùng để map item sang DTO/resource mà vẫn giữ metadata paginator; callback không được làm mất pagination contract.

> [!NOTE]
> `through()` giữ metadata nhưng thay item type/shape; nếu callback trả DTO khác Resource contract, serialization có thể vẫn thành công nhưng frontend nhận payload sai.

## Khi dùng

Dùng để map item sang DTO/resource mà vẫn giữ metadata paginator; callback không được làm mất pagination contract.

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
