---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hasindex
title: Schema::hasIndex()
summary: "Tra cứu Schema::hasIndex(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-hasindex]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::hasIndex()

## Bản chất

`Schema::hasIndex()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Safe rollout: expand → backfill → contract / DB-specific DDL và Schema facade**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$exists = Schema::hasIndex('users', 'users_email_unique');
// Output: bool; name/index columns phải khớp semantics driver.
```

**Bản chất.** `hasIndex()` kiểm tra index hiện hữu theo tên/columns; dùng để guard migration, không thay thế migration repository.

**Khi dùng.** Dùng để làm migration idempotent; kiểm tra tên/index columns theo semantics engine.


| `API` | Công dụng | Trade-off |
| `---` | --- | --- |
| `Schema::create/table` | DDL portable ở mức framework | Driver vẫn có khác biệt về type/constraint/locking |
| `Blueprint::foreignId()->constrained()` | FK theo convention | Tên table/key custom cần khai báo rõ |
| `change()` | Sửa type/modifiers column | Khai báo lại modifiers; index riêng; engine-specific lock/rewrite |
| `Schema::disableForeignKeyConstraints()` | Import/maintenance có kiểm soát | Có thể làm dữ liệu invalid; luôn re-enable trong `finally` và validate sau |
| `Schema::withoutForeignKeyConstraints($callback)` | Tạm tắt FK trong callback rồi khôi phục theo wrapper của framework | Dùng scope thật hẹp; thao tác không kiểm tra lại tính toàn vẹn những row đã ghi |
| `Schema::getIndexes()`/`getForeignKeys()` | Introspection/diagnostics | Không thay migration state; shape phụ thuộc driver |
| `Schema::hasIndex()`/`hasForeignKey()` | Kiểm tra tên hoặc cột/index constraint trong tooling | Không thay migration runner/lock; có thể race nếu dùng để quyết định DDL |
| `DB::pretend($callback)` | Ghi nhận SQL thay vì thực thi trong callback | Dry-run aid, không chứng minh SQL sẽ chạy thành công/DDL safe |
| `php artisan schema:dump` | Tạo baseline schema dump | Có thể squash history; giữ migrations sau dump và backup trước deployment |

Không chạy `disableForeignKeyConstraints()` cho convenience trên production. Nếu buộc phải dùng, scope hẹp, luôn bật lại, và chạy integrity checks; một số engine/DDL semantics không thể khôi phục transaction như mong muốn.

> [!NOTE]
> Idempotence check theo tên index có thể khác engine; kiểm tra cả columns nếu migration yêu cầu.

## Khi dùng

Dùng để làm migration idempotent; kiểm tra tên/index columns theo semantics engine.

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
