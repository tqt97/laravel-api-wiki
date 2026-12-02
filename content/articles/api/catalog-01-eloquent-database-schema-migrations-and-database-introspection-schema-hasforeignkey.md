---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hasforeignkey
title: Schema::hasForeignKey()
summary: "Tra cứu Schema::hasForeignKey(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-hasforeignkey]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::hasForeignKey()

## Bản chất

`Schema::hasForeignKey()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exists = Schema::hasForeignKey('orders', 'orders_user_id_foreign');
// Output: bool; kết quả chỉ phản ánh constraint trên connection hiện tại.
```

**Bản chất.** `hasForeignKey()` kiểm tra foreign key theo tên hoặc columns tùy contract của framework/driver; nó không xác định migration owner hay tính hợp lệ của mọi row hiện tại.

**Khi dùng.** Dùng trong migration guard hoặc drift tooling đã normalize metadata; không dùng boolean này như lock atomic trước khi tạo constraint.

> [!WARNING]
> Hai runner có thể cùng thấy `false` rồi cùng tạo constraint. Migration runner phải có lock/ownership và phải xử lý duplicate-object error theo engine.

## Khi dùng

Dùng trong migration guard hoặc drift tooling đã normalize metadata; không dùng boolean này như lock atomic trước khi tạo constraint.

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
