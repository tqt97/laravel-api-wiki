---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-getforeignkeys
title: getForeignKeys()
summary: "Tra cứu getForeignKeys(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, getforeignkeys]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# getForeignKeys()

## Bản chất

`getForeignKeys()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$foreignKeys = Schema::getForeignKeys('orders');
// Output: metadata foreign key; dùng để audit, không tự sửa schema.
```

**Bản chất.** `getForeignKeys()` đọc metadata constraint hiện tại; nó phù hợp audit nhưng không tự suy ra migration cần chạy.

**Khi dùng.** Dùng cho audit/repair tool theo driver; không dùng để quyết định schema mỗi request.

> [!NOTE]
> `getForeignKeys()` chỉ phản ánh schema trên connection được chọn; nó không cho biết migration nào sở hữu constraint. Tool drift phải đối chiếu tên/columns/on-delete với migration manifest và báo khác biệt, không tự sửa production.

## Khi dùng

Dùng cho audit/repair tool theo driver; không dùng để quyết định schema mỗi request.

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
