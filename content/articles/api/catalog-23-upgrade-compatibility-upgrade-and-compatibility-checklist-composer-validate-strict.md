---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict
title: composer validate --strict
summary: "Tra cứu composer validate --strict: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, composer-validate-strict]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table]
updated: 2026-12-02
---
# composer validate --strict

## Bản chất

`composer validate --strict` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Compatibility model / Platform và dependency gate**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
composer validate --strict
# Output: Composer kiểm tra composer.json, lock metadata và các cảnh báo package ở mức strict.
```

**Bản chất.** Đây là metadata/package hygiene gate. Nó không chứng minh dependency mới tương thích với code path, config, database hay integration provider.

**Khi dùng.** Chạy cùng `composer install` từ lock file, static analysis, test và audit policy. Ghi PHP version, Composer version, lock hash và package diff vào release evidence.

> [!IMPORTANT]
> Dependency solver pass chỉ chứng minh constraint có thể resolve; không chứng minh behavior backward-compatible.

> [!NOTE]
> Khi kiểm tra, lock hash/package diff phải được lưu trong release evidence; sau đó cần chạy test trên runtime target vì metadata hợp lệ không chứng minh extension/provider/schema contract.

## Khi dùng

Chạy cùng `composer install` từ lock file, static analysis, test và audit policy. Ghi PHP version, Composer version, lock hash và package diff vào release evidence.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer check-platform-reqs](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs)
- [php artisan migrate --pretend](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend)
- [Schema::table()](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Compatibility model / Platform và dependency gate**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
