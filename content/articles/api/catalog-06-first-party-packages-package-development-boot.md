---
id: catalog-06-first-party-packages-package-development-boot
title: boot()
summary: "Tra cứu boot(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, boot]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-mergeconfigfrom, catalog-06-first-party-packages-package-development-publishes]
updated: 2026-12-02
---
# boot()

## Bản chất

`boot()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Tạo package và xác định contract / Service Provider: register và boot**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function boot(): void
{
    $this->loadRoutesFrom(__DIR__.'/../routes/web.php');
    $this->loadViewsFrom(__DIR__.'/../resources/views', 'courier');
    // Output: package resources được đăng ký sau khi các provider đã register.
}
```

**Bản chất.** `boot()` chạy sau registration, nơi package load routes, views, translations, migrations, publish groups hoặc commands. Nó vẫn chạy trong application bootstrap, không phải request handler.

**Khi dùng.** Dùng cho integration registration cần framework/container đã sẵn sàng. Không query tenant hoặc mutate business data trong mỗi bootstrap.

> [!NOTE]
> Khi kiểm tra, route/view/resource xuất hiện đúng khi package enabled và boot không ghi dữ liệu; route cache/config cache phải được kiểm tra trong consumer app.

## Khi dùng

Dùng cho integration registration cần framework/container đã sẵn sàng. Không query tenant hoặc mutate business data trong mỗi bootstrap.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [register()](./catalog-06-first-party-packages-package-development-register)
- [mergeConfigFrom()](./catalog-06-first-party-packages-package-development-mergeconfigfrom)
- [publishes()](./catalog-06-first-party-packages-package-development-publishes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/package-development.md`.
- Bài nguồn: **Laravel Package Development: provider, discovery và publishable resources**; context: **Tạo package và xác định contract / Service Provider: register và boot**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
