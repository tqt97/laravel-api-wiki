---
id: catalog-06-first-party-packages-package-development-down
title: down()
summary: "Tra cứu down(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, down]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# down()

## Bản chất

`down()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Publish và load tài nguyên / Routes, migrations và operational compatibility**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->loadRoutesFrom(__DIR__.'/../routes/web.php');

// Package service provider không nên tự “down” route/config khi app đang boot.
// Output: route được đăng ký một lần theo provider lifecycle.
```

**Bản chất.** Package route registration là lifecycle của provider; Laravel không có `down()` đối xứng để tự tháo routes khi application boot. Các migration rollback/teardown phải là command/schema concern riêng, không nhúng vào provider.

**Khi dùng.** Dùng `loadRoutesFrom()` với prefix/name/middleware contract rõ và authorize trong route/controller. Không gọi destructive cleanup trong `boot()` hoặc giả định package có thể tự undo route đã load.

> [!NOTE]
> Khi kiểm tra, route registration không có destructive side effect; cleanup chạy qua explicit command/migration với authorization vận hành.

Package routes nên có namespace/prefix tùy chỉnh được, tên route ổn định, middleware default an toàn và đường opt-out/documentation. Không assume route discovery xử lý authorization thay package. Migration publish phải idempotent theo schema rollout và tương thích nâng cấp; package không nên âm thầm migrate database khi app boot.

Migrations của package cần xem xét connection/schema prefix, duplicate timestamps, destructive `down()`, data backfill và deployment order. Cung cấp command hoặc versioning strategy khi schema update lớn. Nếu package dùng config cache, route cache, event cache hoặc Octane, kiểm tra behavior từng lifecycle.

## Khi dùng

Dùng `loadRoutesFrom()` với prefix/name/middleware contract rõ và authorize trong route/controller. Không gọi destructive cleanup trong `boot()` hoặc giả định package có thể tự undo route đã load.

## Khi không dùng

```php $this->loadRoutesFrom(__DIR__.'/../routes/web.php'); // Package service provider không nên tự “down” route/config khi app đang boot. Migration publish phải idempotent theo schema rollout và tương thích nâng cấp; package không nên âm thầm migrate database khi app boot.

## API liên quan

- [register()](./catalog-06-first-party-packages-package-development-register)
- [boot()](./catalog-06-first-party-packages-package-development-boot)
- [mergeConfigFrom()](./catalog-06-first-party-packages-package-development-mergeconfigfrom)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/package-development.md`.
- Bài nguồn: **Laravel Package Development: provider, discovery và publishable resources**; context: **Publish và load tài nguyên / Routes, migrations và operational compatibility**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
