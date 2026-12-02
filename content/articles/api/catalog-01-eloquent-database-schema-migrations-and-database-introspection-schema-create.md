---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create
title: Schema::create
summary: "Tra cứu Schema::create: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-create]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::create

## Bản chất

`Schema::create` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::create('users', function (Blueprint $table): void {
    $table->id();
    $table->string('timezone')->nullable();
});
// Output: migration tạo table users; rollback/lock DDL phải được kiểm chứng riêng theo engine.
```

**Bản chất.** `Schema::create()` phát DDL tạo table qua grammar của connection; lock, implicit commit và rollback phụ thuộc engine.

**Khi dùng.** Dùng cho migration có expand/contract; không gộp breaking DDL với deploy code chưa tương thích.

> [!NOTE]
> Table mới có thể chưa được code cũ biết tới, nhưng index/FK trong cùng migration vẫn có thể giữ lock; kiểm tra SQL và thời gian chạy trên kích thước dữ liệu dự kiến.

## Khi dùng

Dùng cho migration có expand/contract; không gộp breaking DDL với deploy code chưa tương thích.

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
