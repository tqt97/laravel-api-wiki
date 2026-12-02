---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders
title: withProviders()
summary: "Tra cứu withProviders(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, withproviders]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions]
updated: 2026-12-02
---
# withProviders()

## Bản chất

`withProviders()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Bootstrap execution model / Application configuration**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withProviders([
        App\Providers\AppServiceProvider::class,
        App\Providers\TelemetryServiceProvider::class,
    ])
    ->create();

// Output: application providers được thêm vào bootstrap list; provider register/boot chạy theo lifecycle framework.
```

**Bản chất.** `withProviders()` khai báo application-level providers ở composition root. Package providers có thể đến từ package discovery; không nên đăng ký cùng provider hai lần nếu package đã discover tự động.

**Khi dùng.** Dùng cho provider app cần explicit registration hoặc cần kiểm soát bootstrap. Kiểm tra order/dependency và behavior khi `config:cache`, `route:cache`, test và queue boot.

> [!NOTE]
> Khi kiểm tra, provider cần thiết phải xuất hiện đúng một lần trong application graph; duplicate discovery/registration phải không tạo double listener, double macro hoặc double side effect.

## Khi dùng

Dùng cho provider app cần explicit registration hoặc cần kiểm soát bootstrap. Kiểm tra order/dependency và behavior khi `config:cache`, `route:cache`, test và queue boot.

## Khi không dùng

Package providers có thể đến từ package discovery; không nên đăng ký cùng provider hai lần nếu package đã discover tự động.

## API liên quan

- [Application::configure()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure)
- [withMiddleware()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware)
- [withExceptions()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Bootstrap execution model / Application configuration**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
