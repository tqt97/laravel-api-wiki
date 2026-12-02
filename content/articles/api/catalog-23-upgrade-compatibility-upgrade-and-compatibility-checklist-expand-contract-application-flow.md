---
id: catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-expand-contract-application-flow
title: Expand/contract application flow
summary: "Tra cứu Expand/contract application flow: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Upgrade & Compatibility
language: PHP
source: Laravel Framework 13.x / api-catalog/23-upgrade-compatibility/upgrade-and-compatibility-checklist.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, upgrade-compatibility, expand-contract-application-flow]
related: [catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-check-platform-reqs, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-composer-validate-strict, catalog-23-upgrade-compatibility-upgrade-and-compatibility-checklist-php-artisan-migrate-pretend]
updated: 2026-12-02
---
# Expand/contract application flow

## Bản chất

`Expand/contract application flow` là API được tách riêng từ bài **Upgrade và compatibility checklist**. Context nguồn: **Schema và release artifact / Worker và rollout**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$status = $order->status_v2 ?? $order->status;

$order->forceFill([
    'status' => $status,
    'status_v2' => StatusMapper::toV2($status),
])->save();

// Output: release mới đọc được cả schema cũ/mới và ghi song song trong migration window.
```

**Bản chất.** Expand/contract tách breaking schema change thành các bước additive, dual-read/write, verify rồi mới remove legacy. Đây là compatibility strategy, không phải một Laravel facade.

**Khi dùng.** Dùng khi old/new app, worker hoặc replica có thể coexist. Ghi rõ owner của backfill, mismatch metric, cutover flag, rollback behavior và điều kiện cleanup legacy column.

> [!WARNING]
> Khi kiểm tra, mismatch giữa old/new representation phải được đo trước cutover; rollback code phải còn đọc được schema/data đã expand, còn contract chỉ chạy sau khi old process/payload đã hết.

## Khi dùng

Dùng khi old/new app, worker hoặc replica có thể coexist. Ghi rõ owner của backfill, mismatch metric, cutover flag, rollback behavior và điều kiện cleanup legacy column.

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
