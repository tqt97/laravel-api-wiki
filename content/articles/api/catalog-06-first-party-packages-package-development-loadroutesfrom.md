---
id: catalog-06-first-party-packages-package-development-loadroutesfrom
title: loadRoutesFrom()
summary: "Tra cứu loadRoutesFrom(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, loadroutesfrom]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# loadRoutesFrom()

## Bản chất

`loadRoutesFrom()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->loadRoutesFrom(__DIR__.'/../routes/web.php');
// Output: route package được nạp khi provider boot; authorization/middleware nằm trong route contract.
```

**Bản chất.** `loadRoutesFrom()` load route file một lần trong application boot và tôn trọng route cache lifecycle. Nó không tự thêm auth, tenant scope hay prefix mà package chưa khai báo.

**Khi dùng.** Dùng cho route nội bộ package với name/prefix/middleware ổn định; để consumer opt-out hoặc override khi cần.

> [!WARNING]
> Khi kiểm tra, route không public nhầm khi discovery bật và route cache rebuild đúng; route registration không phải authorization boundary.

## Khi dùng

Dùng cho route nội bộ package với name/prefix/middleware ổn định; để consumer opt-out hoặc override khi cần.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [register()](./catalog-06-first-party-packages-package-development-register)
- [boot()](./catalog-06-first-party-packages-package-development-boot)
- [mergeConfigFrom()](./catalog-06-first-party-packages-package-development-mergeconfigfrom)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/package-development.md`.
- Bài nguồn: **Laravel Package Development: provider, discovery và publishable resources**; context: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
