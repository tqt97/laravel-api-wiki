---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable
title: Schema::hasTable
summary: "Tra cứu Schema::hasTable: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-hastable]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create]
updated: 2026-12-02
---
# Schema::hasTable

## Bản chất

`Schema::hasTable` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Sửa migration schema: thêm, đổi, xóa / `Schema::hasTable/hasColumn` và idempotency**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (Schema::hasTable('legacy_orders')) {
    // Chỉ chạy nhánh tương thích khi table tồn tại.
}
// Output: bool; check table trên connection hiện tại, không thay migration version.
```

**Bản chất.** `hasTable()` đọc metadata hiện tại của connection và trả boolean; nó không biết migration history hoặc trạng thái các connection khác.

**Khi dùng.** Dùng trong compatibility check hoặc tooling có chủ đích; không dùng mỗi request để quyết định schema application.

> [!WARNING]
> Check-then-create chạy đồng thời trên hai deploy runner vẫn có race; migration phải có lock/owner/version rõ và xử lý duplicate object thay vì coi boolean check là atomic.

## Khi dùng

Dùng trong compatibility check hoặc tooling có chủ đích; không dùng mỗi request để quyết định schema application.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasColumn](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn)
- [nullable(false)](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false)
- [Schema::create](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **Sửa migration schema: thêm, đổi, xóa / `Schema::hasTable/hasColumn` và idempotency**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
