---
id: catalog-01-eloquent-database-schema-migrations-and-database-introspection-nullable-false
title: nullable(false)
summary: "Tra cứu nullable(false): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, nullable-false]
related: [catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn, catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create]
updated: 2026-12-02
---
# nullable(false)

## Bản chất

`nullable(false)` là API được tách riêng từ bài **Schema Builder, Migrations và database introspection**. Context nguồn: **`Schema::hasTable/hasColumn` và idempotency / Safe rollout: expand → backfill → contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::table('orders', function (Blueprint $table): void {
    $table->string('status')->nullable(false)->change();
});
// Output: migration yêu cầu mọi row hiện tại hợp lệ trước khi NOT NULL được áp dụng.
```

**Bản chất.** Siết nullable là schema contract change: mọi row hiện hữu phải hợp lệ trước khi DDL chạy.

**Khi dùng.** Backfill và verify NULL rate trước, sau đó mới contract schema; với bảng lớn cần expand/backfill/contract thay vì đổi breaking trong một deploy.

> [!WARNING]
> `change()`/DDL semantics phụ thuộc grammar/driver; review SQL thật bằng `--pretend` và kế hoạch lock trước khi chạy production.

> [!NOTE]
> Không xem migration pass là bằng chứng application code đã gửi field mới trên mọi path.

Thay đổi breaking trên dữ liệu lớn nên tách deploy:

1. **Expand:** thêm nullable column/table/index mà code cũ vẫn chạy được.
2. **Deploy dual-compatible code:** đọc cũ/mới hoặc ghi cả hai theo thứ tự an toàn.
3. **Backfill theo batch:** `chunkById`/job, idempotent, checkpoint, throttle và metric; không lock table lâu trong migration.
4. **Verify:** so sánh count/checksum/null rate và error budget.
5. **Contract:** bỏ fallback/column cũ sau khi mọi node/job/consumer đã chuyển.

`nullable(false)` cần biết backfill hoàn tất và default semantics đúng; thêm `NOT NULL`/index có thể scan table. Với zero-downtime, đọc release notes của engine và migration strategy cụ thể.

## Khi dùng

Backfill và verify NULL rate trước, sau đó mới contract schema; với bảng lớn cần expand/backfill/contract thay vì đổi breaking trong một deploy.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schema::hasTable](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hastable)
- [Schema::hasColumn](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-hascolumn)
- [Schema::create](./catalog-01-eloquent-database-schema-migrations-and-database-introspection-schema-create)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/schema-migrations-and-database-introspection.md`.
- Bài nguồn: **Schema Builder, Migrations và database introspection**; context: **`Schema::hasTable/hasColumn` và idempotency / Safe rollout: expand → backfill → contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
