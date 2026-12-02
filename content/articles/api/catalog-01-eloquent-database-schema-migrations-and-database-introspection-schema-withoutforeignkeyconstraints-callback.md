---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-withoutforeignkeyconstraints-callback
title: Schema::withoutForeignKeyConstraints($callback)
summary: "Tra cứu Schema::withoutForeignKeyConstraints($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-withoutforeignkeyconstraints-callback]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::withoutForeignKeyConstraints($callback)

## Bản chất

`Schema::withoutForeignKeyConstraints($callback)` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::withoutForeignKeyConstraints(function (): void {
    DB::table('legacy_rows')->truncate();
});
// Output: callback chạy trong vùng tạm tắt FK; exception vẫn phải được xử lý/rollback theo transaction.
```

**Bản chất.** Callback chạy trong scope tạm tắt FK rồi khôi phục setting; dữ liệu sai vẫn tồn tại nếu callback không tự validate.

**Khi dùng.** Dùng trong callback ngắn có rollback/audit; việc tắt FK không tắt validation domain.

> [!NOTE]
> Exception trong callback không tự hoàn tác dữ liệu đã ghi nếu engine không rollback thao tác đó. Test orphan/integrity sau callback và chọn transaction hoặc cleanup compensation theo engine thực tế.

## Khi dùng

Dùng trong callback ngắn có rollback/audit; việc tắt FK không tắt validation domain.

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
