---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-getcolumns
title: Schema::getColumns()
summary: "Tra cứu Schema::getColumns(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-getcolumns]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::getColumns()

## Bản chất

`Schema::getColumns()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Seeders và factories: dữ liệu lặp lại có kiểm soát / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$columns = Schema::getColumns('orders');
// Output: metadata column theo grammar/driver; field và shape cần normalize trước khi compare.
```

**Bản chất.** `getColumns()` đọc metadata chi tiết hơn listing, nhưng return shape vẫn phụ thuộc driver và quyền introspection.

**Khi dùng.** Dùng để audit type/nullability/default hoặc sinh báo cáo drift; không dùng raw metadata làm contract portable giữa MySQL và PostgreSQL.

> [!NOTE]
> Hãy chuẩn hóa tên, type và nullability theo driver trước khi diff; khác biệt format không đồng nghĩa schema behavior khác.

## Khi dùng

Dùng để audit type/nullability/default hoặc sinh báo cáo drift; không dùng raw metadata làm contract portable giữa MySQL và PostgreSQL.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasTable](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable)
- [Schema::hasColumn](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn)
- [nullable(false)](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **Seeders và factories: dữ liệu lặp lại có kiểm soát / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
