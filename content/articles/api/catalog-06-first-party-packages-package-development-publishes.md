---
id: catalog-06-first-party-packages-package-development-publishes
title: publishes()
summary: "Tra cứu publishes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, publishes]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# publishes()

## Bản chất

`publishes()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->publishes([
    __DIR__.'/../config/courier.php' => config_path('courier.php'),
], 'courier-config');
// Output: consumer có thể copy file bằng vendor:publish; file trở thành app-owned fork.
```

**Bản chất.** `publishes()` khai báo artifact để consumer copy ra ứng dụng. Sau publish, package không còn là owner duy nhất của file; upgrade phải document diff/migration.

**Khi dùng.** Dùng cho config/assets/views cần chỉnh sửa phía app. Giữ runtime fallback qua `mergeConfigFrom()` và không publish secret hoặc credential.

> [!WARNING]
> Khi kiểm tra, publish không âm thầm overwrite file đã chỉnh sửa; kiểm tra `--force` riêng vì nó có thể phá local policy/config.

## Khi dùng

Dùng cho config/assets/views cần chỉnh sửa phía app. Giữ runtime fallback qua `mergeConfigFrom()` và không publish secret hoặc credential.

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
