---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table
title: Schema::table()
summary: "Tra cứu Schema::table(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, schema-table]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# Schema::table()

## Bản chất

`Schema::table()` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Platform và dependency gate / Schema và release artifact**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::table('orders', function (Blueprint $table): void {
    $table->string('status_v2')->nullable()->index();
});

// Output: schema được mở rộng mà old code vẫn có thể bỏ qua column mới.
```

**Bản chất.** Expand migration thêm cấu trúc tương thích với old release: nullable column, table/index mới hoặc additive enum strategy. Backfill và enforcement được tách thành bước khác.

**Khi dùng.** Dùng cho expand → deploy readers → backfill → dual-write/verify → switch reads → enforce → contract. Kiểm tra DDL lock, default rewrite, index build và rollback trước khi chạy production.

> [!IMPORTANT]
> Khi kiểm tra, old release phải tiếp tục đọc/ghi được sau migration additive; nếu column mới là NOT NULL/đổi type khiến old code fail, đó không còn là expand migration an toàn.

## Khi dùng

Dùng cho expand → deploy readers → backfill → dual-write/verify → switch reads → enforce → contract. Kiểm tra DDL lock, default rewrite, index build và rollback trước khi chạy production.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer check-platform-reqs](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs)
- [composer validate --strict](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict)
- [php artisan migrate --pretend](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Platform và dependency gate / Schema và release artifact**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
