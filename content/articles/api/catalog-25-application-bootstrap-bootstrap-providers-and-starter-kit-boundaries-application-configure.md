---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure
title: Application::configure()
summary: "Tra cứu Application::configure(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, application-configure]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions]
updated: 2026-12-02
---
# Application::configure()

## Bản chất

`Application::configure()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Bootstrap execution model / Application configuration**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
    )
    ->withProviders([
        App\Providers\AppServiceProvider::class,
    ])
    ->create();

// Output: composition root tạo application với routing/provider configuration trước execution lifecycle.
```

**Bản chất.** `Application::configure()` tạo builder cho application bootstrap. Các `with*` call khai báo composition; `create()` hoàn tất application object để framework tiếp tục boot.

**Khi dùng.** Giữ bootstrap declarative, deterministic và không thực hiện database/network side effect. Đường dẫn routes/providers phải cache-compatible và được kiểm tra ở web/CLI/test execution.

> [!WARNING]
> Khi kiểm tra, boot ứng dụng qua HTTP, Artisan và queue phải tạo cùng composition graph cần thiết; `configure()` không được resolve request/user hoặc gọi external service trong bootstrap.

## Khi dùng

Giữ bootstrap declarative, deterministic và không thực hiện database/network side effect. Đường dẫn routes/providers phải cache-compatible và được kiểm tra ở web/CLI/test execution.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [withProviders()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders)
- [withMiddleware()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware)
- [withExceptions()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Bootstrap execution model / Application configuration**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
