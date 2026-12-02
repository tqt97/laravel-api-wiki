---
id: catalog-06-first-party-packages-package-development-register
title: register()
summary: "Tra cứu register(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, register]
related: [catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom, catalog-06-first-party-packages-package-development-publishes]
updated: 2026-12-02
---
# register()

## Bản chất

`register()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Tạo package và xác định contract / Service Provider: register và boot**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function register(): void
{
    $this->mergeConfigFrom(__DIR__.'/../config/courier.php', 'courier');
    $this->app->singleton(CourierClient::class, fn ($app) =>
        new CourierClient($app['config']['courier.api_key']));
    // Output: binding/config default được đăng ký; chưa gọi network hay query database.
}
```

**Bản chất.** `register()` chạy trong phase container registration, phù hợp binding và config merge. Dependency có thể chưa được boot; resolve sớm hoặc I/O ở đây tạo thứ tự provider và testability risk.

**Khi dùng.** Dùng để bind interface, singleton/factory và default config. Đưa route/event/publish/command registration sang `boot()`.

> [!WARNING]
> Khi kiểm tra, app boot không tạo external side effect chỉ vì provider được load; test provider dependency ở nhiều thứ tự để phát hiện resolve quá sớm.

## Khi dùng

Dùng để bind interface, singleton/factory và default config. Đưa route/event/publish/command registration sang `boot()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [boot()](./catalog-06-first-party-packages-package-development-boot)
- [mergeConfigFrom()](./catalog-06-first-party-packages-package-development-mergeconfigfrom)
- [publishes()](./catalog-06-first-party-packages-package-development-publishes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/package-development.md`.
- Bài nguồn: **Laravel Package Development: provider, discovery và publishable resources**; context: **Tạo package và xác định contract / Service Provider: register và boot**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
