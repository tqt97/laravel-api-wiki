---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-route-cache
title: route:cache
summary: "Tra cứu route:cache: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, route-cache]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# route:cache

## Bản chất

`route:cache` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Platform và dependency gate / Schema và release artifact**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan route:cache
# Output: route collection được compile thành artifact; route closure và naming/middleware phải cache-compatible.
```

**Bản chất.** Route cache thay đổi bootstrap path và artifact được dùng bởi process mới. Route discovery, closure, controller signature, middleware alias và route name đều là compatibility surface.

**Khi dùng.** Chạy trong release build, kiểm tra route list/smoke endpoint sau cache và invalidate artifact đúng cách khi deploy. Không coi cache build pass là bằng chứng middleware/auth/URL behavior đúng.

> [!NOTE]
> Khi kiểm tra, route list trước/sau cache phải giữ name, URI, middleware và binding semantics; smoke test phải kiểm tra cả anonymous, authorized và forbidden branch.

## Khi dùng

Chạy trong release build, kiểm tra route list/smoke endpoint sau cache và invalidate artifact đúng cách khi deploy. Không coi cache build pass là bằng chứng middleware/auth/URL behavior đúng.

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
