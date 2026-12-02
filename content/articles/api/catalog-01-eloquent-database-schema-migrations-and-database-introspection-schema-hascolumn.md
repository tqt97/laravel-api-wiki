---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn
title: Schema::hasColumn
summary: "Tra cứu Schema::hasColumn: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-hascolumn]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create]
updated: 2026-12-02
---
# Schema::hasColumn

## Bản chất

`Schema::hasColumn` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Sửa migration schema: thêm, đổi, xóa / `Schema::hasTable/hasColumn` và idempotency**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (Schema::hasColumn('users', 'timezone')) {
    // Chạy nhánh tương thích khi column đã tồn tại.
}
// Output: bool; check column trên connection hiện tại.
```

**Bản chất.** `hasColumn()` kiểm tra metadata của một column hiện hữu, nhưng không chứng minh kiểu, index, nullability hay migration đã hoàn tất trên mọi node.

**Khi dùng.** Dùng cho code chuyển tiếp hoặc tooling repair; với migration bình thường, versioned migration vẫn là nguồn sự thật.

> [!NOTE]
> `true` chỉ nói column tồn tại. Nếu code phụ thuộc type/default/index, phải introspect hoặc assert thêm các thuộc tính đó thay vì coi check này là compatibility proof.



Schema introspection hữu ích cho migration repair/tooling có chủ đích; không biến migration thành reconciliation engine. Check-then-create có race khi nhiều deploy/migration runner chạy song song, và `down()` cần biết chính migration đó có sở hữu object hay không. Ưu tiên migration versioned, lock migration runner và deploy một writer.

Các API thường dùng: `hasTable`, `hasColumn`, `hasIndex`, `hasForeignKey`, `getColumnListing`, `getColumns`, `getIndexes`, `getForeignKeys`, `getTables`, `getViews`. `hasIndex($table, $indexOrColumns, $type)` hữu ích cho tooling kiểm tra tên/cột và loại index; không biến check-then-DDL thành thao tác atomic. Introspection/return shape phụ thuộc grammar/driver; hạn chế chạy trên request path hoặc vòng lặp từng bảng.

> [!NOTE]
> Runtime introspection không thay migration history; nhiều connection có thể có schema khác nhau.

## Khi dùng

Dùng cho code chuyển tiếp hoặc tooling repair; với migration bình thường, versioned migration vẫn là nguồn sự thật.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasTable](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable)
- [nullable(false)](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false)
- [Schema::create](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **Sửa migration schema: thêm, đổi, xóa / `Schema::hasTable/hasColumn` và idempotency**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
