---
id: catalog-06-first-party-packages-package-development-publishesmigrations
title: publishesMigrations()
summary: "Tra cứu publishesMigrations(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, publishesmigrations]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# publishesMigrations()

## Bản chất

`publishesMigrations()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->publishesMigrations([
    __DIR__.'/../database/migrations' => database_path('migrations'),
]);
// Output: migration package được publish với timestamp mới; app chịu trách nhiệm chạy migrate.
```

**Bản chất.** `publishesMigrations()` đưa migration vào app consumer để migration runner của app quản lý. Nó không tự đảm bảo schema đã migrate hoặc rollback an toàn.

**Khi dùng.** Dùng khi package cần schema do consumer sở hữu và review trong deployment. Thiết kế migration backward-compatible với rolling release.

> [!WARNING]
> Khi kiểm tra, publish không tạo duplicate migration class/timestamp; destructive schema change cần expand/contract plan.

## Khi dùng

Dùng khi package cần schema do consumer sở hữu và review trong deployment. Thiết kế migration backward-compatible với rolling release.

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
