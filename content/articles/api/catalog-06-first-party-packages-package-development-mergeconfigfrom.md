---
id: catalog-06-first-party-packages-package-development-mergeconfigfrom
title: mergeConfigFrom()
summary: "Tra cứu mergeConfigFrom(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, mergeconfigfrom]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-publishes]
updated: 2026-12-02
---
# mergeConfigFrom()

## Bản chất

`mergeConfigFrom()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->mergeConfigFrom(__DIR__.'/../config/courier.php', 'courier');
$timeout = config('courier.timeout');
// Output: default key có mặt nếu consumer chưa override; config app vẫn được ưu tiên.
```

**Bản chất.** `mergeConfigFrom()` nạp default config vào repository trong bootstrap; nó không publish file và không ghi ngược vào config của consumer.

**Khi dùng.** Dùng để package chạy được ngay sau install, đồng thời cho app override key. Với nested config, kiểm tra semantics merge và không đặt secret thật trong default file.

> [!NOTE]
> Khi kiểm tra, config consumer đã khai báo không bị default overwrite; test cả `config:cache` và app chưa publish config.

## Khi dùng

Dùng để package chạy được ngay sau install, đồng thời cho app override key. Với nested config, kiểm tra semantics merge và không đặt secret thật trong default file.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [register()](./catalog-06-first-party-packages-package-development-register)
- [boot()](./catalog-06-first-party-packages-package-development-boot)
- [publishes()](./catalog-06-first-party-packages-package-development-publishes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/package-development.md`.
- Bài nguồn: **Laravel Package Development: provider, discovery và publishable resources**; context: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
