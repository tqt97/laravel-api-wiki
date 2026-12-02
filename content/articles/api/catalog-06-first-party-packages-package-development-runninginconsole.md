---
id: catalog-06-first-party-packages-package-development-runninginconsole
title: runningInConsole()
summary: "Tra cứu runningInConsole(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/package-development.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, runninginconsole]
related: [catalog-06-first-party-packages-package-development-register, catalog-06-first-party-packages-package-development-boot, catalog-06-first-party-packages-package-development-mergeconfigfrom]
updated: 2026-12-02
---
# runningInConsole()

## Bản chất

`runningInConsole()` là API được tách riêng từ bài **Laravel Package Development: provider, discovery và publishable resources**. Context nguồn: **Package discovery và đăng ký tường minh / Publish và load tài nguyên**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if ($this->app->runningInConsole()) {
    $this->commands([SyncCourierCatalog::class]);
}
// Output: console-only registration không chạy trong HTTP application bootstrap.
```

**Bản chất.** `runningInConsole()` cho biết bootstrap hiện tại có phải CLI hay không. Nó không cho biết worker là queue, scheduler hay command nào và không thay authorization.

**Khi dùng.** Dùng để tránh load CLI-only integration trong web request. Không dùng để bỏ qua policy hoặc suy luận mọi console invocation đều trusted.

> [!NOTE]
> Khi kiểm tra, HTTP request không đăng ký console-only behavior còn CLI/worker có capability cần thiết; test cả `artisan` và HTTP kernel.

## Khi dùng

Dùng để tránh load CLI-only integration trong web request. Không dùng để bỏ qua policy hoặc suy luận mọi console invocation đều trusted.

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
