---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-getindexes
title: Schema::getIndexes()
summary: "Tra cứu Schema::getIndexes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-getindexes]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::getIndexes()

## Bản chất

`Schema::getIndexes()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$indexes = Schema::getIndexes('users');
// Output: metadata index của table; shape phụ thuộc driver.
```

**Bản chất.** `getIndexes()` trả metadata index theo driver; shape và option không nên được coi là portable JSON contract.

**Khi dùng.** Dùng cho audit/repair hoặc migration guard; normalize metadata theo driver trước khi so sánh.

> [!NOTE]
> Cùng một index có thể khác tên/option giữa MySQL và PostgreSQL; tooling phải so sánh columns/uniqueness theo semantics, không so sánh raw metadata JSON.

> [!NOTE]
> Metadata index khác shape giữa driver; normalize field cần dùng trước khi so sánh.

## Khi dùng

Dùng cho audit/repair hoặc migration guard; normalize metadata theo driver trước khi so sánh.

## Khi không dùng

``` **Bản chất.** `getIndexes()` trả metadata index theo driver; shape và option không nên được coi là portable JSON contract.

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
