---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-config-cache
title: config:cache
summary: "Tra cứu config:cache: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, config-cache]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# config:cache

## Bản chất

`config:cache` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Platform và dependency gate / Schema và release artifact**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan config:cache
# Output: config artifact được build từ environment/secret tại thời điểm command chạy.
```

**Bản chất.** Config cache là release artifact. Giá trị env/secret inject sau command không tự xuất hiện trong artifact; process đã boot cũng không tự reload.

**Khi dùng.** Build sau khi secret/config đã sẵn sàng, verify key/version đã redact, sau đó restart/reload PHP-FPM, worker, Horizon, Octane và scheduler theo lifecycle tương ứng.

> [!WARNING]
> Khi kiểm tra, thay environment sau khi build không được làm artifact đổi. Release gate phải đọc version/presence đã redact từ đúng artifact và xác nhận process mới đã nạp nó.

## Khi dùng

Build sau khi secret/config đã sẵn sàng, verify key/version đã redact, sau đó restart/reload PHP-FPM, worker, Horizon, Octane và scheduler theo lifecycle tương ứng.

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
