---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-queue-restart
title: queue:restart
summary: "Tra cứu queue:restart: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, queue-restart]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# queue:restart

## Bản chất

`queue:restart` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Schema và release artifact / Worker và rollout**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```bash
php artisan queue:restart
# Output: worker nhận tín hiệu thoát sau job hiện tại; supervisor phải khởi động worker mới.
```

**Bản chất.** Command gửi restart signal qua cache; worker không bị kill giữa job theo semantics graceful. Job đang chạy và payload đã nằm trong broker không tự được migrate.

**Khi dùng.** Sau config/code change cần restart worker theo rollout policy. Giữ old job class/field có thể deserialize trong overlap window; kiểm tra timeout, retry_after/visibility timeout và supervisor replacement.

> [!WARNING]
> Khi kiểm tra, sau restart signal, job đang chạy hoàn tất hoặc retry theo policy; worker mới phải có release/config version mới, còn payload cũ vẫn deserialize/handle được trong overlap window.

## Khi dùng

Sau config/code change cần restart worker theo rollout policy. Giữ old job class/field có thể deserialize trong overlap window; kiểm tra timeout, retry_after/visibility timeout và supervisor replacement.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [composer check-platform-reqs](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs)
- [composer validate --strict](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict)
- [php artisan migrate --pretend](./catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md`.
- Bài nguồn: **Upgrade và compatibility checklist**; context: **Schema và release artifact / Worker và rollout**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
