---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-change
title: change()
summary: "Tra cứu change(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, change]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# change()

## Bản chất

`change()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$table->string('name', 120)->change();
// Output: column được alter; phải mô tả lại modifier muốn giữ vì engine có thể bỏ modifier không khai báo.
```

**Bản chất.** `change()` alter column hiện hữu; modifier không khai báo lại có thể bị mất tùy grammar/engine.

**Khi dùng.** Dùng trong migration có test trên engine thật; khai báo lại nullable/default/comment/index modifier cần giữ.

> [!NOTE]
> `change()` có thể làm mất modifier không khai báo lại (default, unsigned, collation); kiểm tra SQL sinh ra và chạy test trên đúng engine production.

## Khi dùng

Dùng trong migration có test trên engine thật; khai báo lại nullable/default/comment/index modifier cần giữ.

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
