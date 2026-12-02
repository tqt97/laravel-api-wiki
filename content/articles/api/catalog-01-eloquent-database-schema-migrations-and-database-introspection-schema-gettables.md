---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-gettables
title: Schema::getTables()
summary: "Tra cứu Schema::getTables(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, schema-gettables]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false]
updated: 2026-12-02
---
# Schema::getTables()

## Bản chất

`Schema::getTables()` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **Seeders và factories: dữ liệu lặp lại có kiểm soát / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$tables = Schema::getTables();
$views = Schema::getViews();
// Output: metadata table/view theo connection; không phải migration manifest.
```

**Bản chất.** `getTables()` và `getViews()` liệt kê object schema hiện tại; kết quả phụ thuộc grammar, database user và naming rules của driver.

**Khi dùng.** Dùng trong tooling/health check có kiểm soát để phát hiện object ngoài manifest; không gọi mỗi request hoặc suy luận portability từ SQLite.

> [!NOTE]
> Danh sách object không cho biết object được migration nào sở hữu. Drift tool phải đối chiếu manifest/version và báo cáo trước khi sửa production.

- Invariant dữ liệu: constraint DB trước, validation sau để đưa lỗi thân thiện.
- Thay đổi bảng lớn: expand/backfill/contract, không chạy data migration nặng trong deploy lock.
- Cần introspection: `Schema::get*` cho tooling/admin diagnostics, không query mỗi request.
- Muốn xem SQL migration: `--pretend`, sau đó review với engine thực tế.
- Muốn chạy migration an toàn nhiều node: lock + single migration runner + backward-compatible deploy.

## Khi dùng

Dùng trong tooling/health check có kiểm soát để phát hiện object ngoài manifest; không gọi mỗi request hoặc suy luận portability từ SQLite.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasTable](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable)
- [Schema::hasColumn](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn)
- [nullable(false)](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **Seeders và factories: dữ liệu lặp lại có kiểm soát / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
