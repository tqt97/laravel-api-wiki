---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend
title: php artisan migrate --pretend
summary: "Tra cứu php artisan migrate --pretend: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, php-artisan-migrate-pretend]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table]
updated: 2026-12-02
---
# php artisan migrate --pretend

## Bản chất

`php artisan migrate --pretend` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Platform và dependency gate / Schema và release artifact**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan migrate --pretend --database=mysql
# Output: hiển thị SQL migration dự kiến trên connection đã chọn; database chưa bị mutate.
```

**Bản chất.** `--pretend` giúp review SQL, nhưng không mô phỏng đầy đủ lock duration, data distribution, replication hoặc online DDL behavior.

**Khi dùng.** Review SQL/DDL, index size, nullable/default/backfill strategy và connection trước rollout. Với bảng lớn, benchmark/online migration trên staging có cardinality tương đương production.

> [!WARNING]
> Khi kiểm tra, pretend phải đúng connection/driver và migration path, nhưng không được dùng để khẳng định lock duration hoặc online DDL behavior; staging phải đo với cardinality gần production.

## Khi dùng

Review SQL/DDL, index size, nullable/default/backfill strategy và connection trước rollout. Với bảng lớn, benchmark/online migration trên staging có cardinality tương đương production.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer check-platform-reqs](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs)
- [composer validate --strict](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict)
- [Schema::table()](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Platform và dependency gate / Schema và release artifact**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
