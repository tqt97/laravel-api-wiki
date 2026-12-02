---
id: catalog-06-first-party-packages-package-development-commands
title: commands()
summary: "Tra cứu commands(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, commands]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# commands()

## Bản chất

`commands()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->commands([SyncCourierCatalog::class]);
// Output: Artisan nhận command khi chạy trong console; service handler vẫn có thể gọi độc lập.
```

**Bản chất.** `commands()` đăng ký command class với Artisan, thường chỉ cần trong console bootstrap. Nó không biến command thành queue job hoặc application service.

**Khi dùng.** Dùng cho package CLI/admin workflow; command parse input rồi gọi service, giữ side effect/idempotency ở layer domain.

> [!NOTE]
> Khi kiểm tra, command có exit code/error contract rõ và HTTP boot không load console-only dependency; test command qua consumer-like app.

## Khi dùng

Dùng cho package CLI/admin workflow; command parse input rồi gọi service, giữ side effect/idempotency ở layer domain.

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
