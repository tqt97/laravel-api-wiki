---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn
title: whereColumn()
summary: "Tra cứu whereColumn(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, wherecolumn]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# whereColumn()

## Bản chất

`whereColumn()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Ba tầng truy vấn / Query Builder nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$overdue = DB::table('invoices')
    ->whereColumn('invoices.due_at', '<', 'invoices.paid_at')
    ->whereNull('invoices.voided_at')
    ->get();

// Output: chỉ lấy invoice có paid_at sau due_at; hai vế được coi là column reference, không phải literal value.
```

**Bản chất.** `whereColumn()` tạo predicate so sánh giữa các cột, hoặc giữa cột và cột với operator được chỉ định. Nó khác `where()`: `where('paid_at', '>', 'due_at')` sẽ bind `due_at` như một chuỗi giá trị thay vì tham chiếu column.

**Khi dùng.** Dùng cho invariant giữa các cột, correlated subquery và điều kiện cần giữ nguyên semantics SQL. Tên bảng/cột/operator phải đến từ mapping tin cậy; không nối trực tiếp input request vào arguments.

> [!WARNING]
> Khi kiểm tra, cần test cả trường hợp `NULL` vì SQL three-valued logic có thể loại row thay vì trả `false`. Nếu column cần dynamic, map key người dùng chọn sang identifier cố định rồi mới gọi API; binding không bảo vệ identifier.

## Khi dùng

Dùng cho invariant giữa các cột, correlated subquery và điều kiện cần giữ nguyên semantics SQL. Tên bảng/cột/operator phải đến từ mapping tin cậy; không nối trực tiếp input request vào arguments.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Ba tầng truy vấn / Query Builder nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
