---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs
title: composer check-platform-reqs
summary: "Tra cứu composer check-platform-reqs: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, composer-check-platform-reqs]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table]
updated: 2026-12-02
---
# composer check-platform-reqs

## Bản chất

`composer check-platform-reqs` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Compatibility model / Platform và dependency gate**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
composer check-platform-reqs
# Output: kiểm tra PHP/extensions thực tế của runtime có đáp ứng platform requirements hay không.
```

**Bản chất.** Command kiểm tra environment đang chạy, không giải quyết dependency behavior, config, database driver, browser binary hoặc provider contract.

**Khi dùng.** Chạy trên image/runtime gần production và trong release gate. Không chỉ chạy trên máy developer; CLI PHP và FPM/worker PHP có thể khác extension/config.

> [!WARNING]
> Khi kiểm tra, chạy command trong chính image/role sẽ serve traffic; pass trên CLI developer không đủ nếu FPM/worker dùng PHP binary hoặc extension set khác.

## Khi dùng

Chạy trên image/runtime gần production và trong release gate. Không chỉ chạy trên máy developer; CLI PHP và FPM/worker PHP có thể khác extension/config.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer validate --strict](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict)
- [php artisan migrate --pretend](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend)
- [Schema::table()](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-schema-table)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Compatibility model / Platform và dependency gate**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
