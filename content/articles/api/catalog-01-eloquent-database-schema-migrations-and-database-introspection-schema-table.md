---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-table
title: Schema::table
summary: "Tra cứu Schema::table: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-table]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::table

## Bản chất

`Schema::table` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::table('users', function (Blueprint $table): void {
    $table->string('timezone')->nullable();
});
// Output: table users được alter; DDL lock và backward compatibility phụ thuộc engine.
```

**Bản chất.** `Schema::table()` alter một table hiện hữu thông qua Blueprint. Khác `Schema::create()`, nó phải tương thích với dữ liệu và code đang chạy trên table đó.

**Khi dùng.** Dùng cho migration expand/contract; tách column/index nullable khỏi bước contract nếu bảng lớn hoặc deploy rolling.

> [!WARNING]
> `Schema::table()` không tự làm thay đổi an toàn không lock. DDL có thể scan/rewrite table hoặc block request; migration phải có kế hoạch lock và rollback riêng.

## Khi dùng

Dùng cho migration expand/contract; tách column/index nullable khỏi bước contract nếu bảng lớn hoặc deploy rolling.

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
