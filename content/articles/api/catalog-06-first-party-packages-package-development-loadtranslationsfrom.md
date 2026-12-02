---
id: catalog-06-first-party-packages-package-development-loadtranslationsfrom
title: loadTranslationsFrom()
summary: "Tra cứu loadTranslationsFrom(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, loadtranslationsfrom]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# loadTranslationsFrom()

## Bản chất

`loadTranslationsFrom()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->loadTranslationsFrom(__DIR__.'/../lang', 'courier');
$label = __('courier::messages.retry');
// Output: key được resolve theo locale hiện tại và fallback của app/package.
```

**Bản chất.** `loadTranslationsFrom()` đăng ký translation namespace của package; consumer có thể override key theo load order/namespace.

**Khi dùng.** Dùng cho package cần đa ngôn ngữ, giữ key ổn định và fallback rõ. Không lưu secret, feature flag hoặc config mutable trong translation file.

> [!NOTE]
> Khi kiểm tra, locale thiếu key rơi về fallback có chủ đích; test locale package và locale consumer override khi release.

## Khi dùng

Dùng cho package cần đa ngôn ngữ, giữ key ổn định và fallback rõ. Không lưu secret, feature flag hoặc config mutable trong translation file.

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
