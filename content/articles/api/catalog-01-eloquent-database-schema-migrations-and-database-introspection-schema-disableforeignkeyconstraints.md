---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-disableforeignkeyconstraints
title: Schema::disableForeignKeyConstraints()
summary: "Tra cứu Schema::disableForeignKeyConstraints(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-disableforeignkeyconstraints]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::disableForeignKeyConstraints()

## Bản chất

`Schema::disableForeignKeyConstraints()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::disableForeignKeyConstraints();
// Output: kiểm tra ràng buộc bị tắt trong connection hiện tại; không phải cơ chế đồng bộ đa connection.
```

**Bản chất.** API này tạm tắt enforcement FK ở connection hiện tại; nó không kiểm tra lại integrity và không đồng bộ toàn hệ thống.

**Khi dùng.** Chỉ dùng trong thao tác dữ liệu có thứ tự phụ thuộc rõ; không coi việc tắt FK là cách sửa dữ liệu sai.

> [!NOTE]
> Tắt FK không làm dữ liệu hợp lệ; luôn có integrity check sau callback và scope connection rõ.

## Khi dùng

Chỉ dùng trong thao tác dữ liệu có thứ tự phụ thuộc rõ; không coi việc tắt FK là cách sửa dữ liệu sai.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasTable](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable)
- [Schema::hasColumn](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn)
- [nullable(false)](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
