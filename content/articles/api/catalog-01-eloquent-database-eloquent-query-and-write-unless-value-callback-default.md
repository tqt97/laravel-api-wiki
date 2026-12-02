---
id: catalog-01-eloquent-database-eloquent-query-and-write-unless-value-callback-default
title: unless($value, $callback, $default)
summary: "Tra cứu unless($value, $callback, $default): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, unless-value-callback-default]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# unless($value, $callback, $default)

## Bản chất

`unless($value, $callback, $default)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`DB::transaction()` / Short-hand điều kiện của Builder**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$query = User::query()->unless(
    $includeInactive,
    fn ($query) => $query->where('active', true),
);
// Output: filter active được thêm khi $includeInactive là falsey.
```

**Bản chất.** `unless()` là nhánh ngược của `when()`: callback chính chạy khi value falsey. Semantics truthiness vẫn là của PHP và callback vẫn có thể làm thay đổi kiểu chain.

**Khi dùng.** Dùng khi điều kiện phủ định giúp câu query dễ đọc; dùng `when()` nếu phủ định làm người đọc khó xác định nhánh nào được áp dụng.

> [!NOTE]
> Assertion nên kiểm tra hai giá trị true/false và một giá trị falsey dễ nhầm như `0`; không dùng tên method để suy ra “false” theo strict boolean.

## Khi dùng

Dùng khi điều kiện phủ định giúp câu query dễ đọc; dùng `when()` nếu phủ định làm người đọc khó xác định nhánh nào được áp dụng.

## Khi không dùng

> [!NOTE] > Assertion nên kiểm tra hai giá trị true/false và một giá trị falsey dễ nhầm như `0`; không dùng tên method để suy ra “false” theo strict boolean.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`DB::transaction()` / Short-hand điều kiện của Builder**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
