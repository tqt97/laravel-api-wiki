---
id: catalog-06-first-party-packages-package-development-loadviewsfrom
title: loadViewsFrom()
summary: "Tra cứu loadViewsFrom(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, loadviewsfrom]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# loadViewsFrom()

## Bản chất

`loadViewsFrom()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->loadViewsFrom(__DIR__.'/../resources/views', 'courier');
return view('courier::dashboard');
// Output: view namespace `courier::` resolve được và consumer override path được ưu tiên.
```

**Bản chất.** `loadViewsFrom()` đăng ký namespace view package, cho phép app override view cùng namespace. Nó không validate path động từ user input.

**Khi dùng.** Dùng cho UI package có fallback mặc định và extension seam rõ. Giữ data preparation/authorization ngoài Blade.

> [!NOTE]
> Khi kiểm tra, package view dùng được khi chưa publish và override của consumer không làm rơi vào path ngoài allowlist.

## Khi dùng

Dùng cho UI package có fallback mặc định và extension seam rõ. Giữ data preparation/authorization ngoài Blade.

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
