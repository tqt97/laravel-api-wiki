---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-blueprint-foreignid-constrained
title: Blueprint::foreignId()->constrained()
summary: "Tra cứu Blueprint::foreignId()->constrained(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, blueprint-foreignid-constrained]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Blueprint::foreignId()->constrained()

## Bản chất

`Blueprint::foreignId()->constrained()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$table->foreignId('team_id')->constrained()->cascadeOnDelete();
// Output: foreign key tới teams.id; tên bảng/column suy ra theo convention.
```

**Bản chất.** `foreignId()->constrained()` tạo cột khóa và foreign key theo convention; tên/cascade suy ra phải được kiểm tra với schema thật.

**Khi dùng.** Dùng khi convention local khớp bảng/khóa; nếu tên bất thường, khai báo tường minh thay vì tin vào suy luận.

> [!NOTE]
> `constrained()` suy luận table/key theo convention; tên lệch sẽ tạo FK sai hoặc migration fail, còn cascade phải khớp thứ tự xóa của domain.

## Khi dùng

Dùng khi convention local khớp bảng/khóa; nếu tên bất thường, khai báo tường minh thay vì tin vào suy luận.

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
