---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware
title: withMiddleware()
summary: "Tra cứu withMiddleware(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, withmiddleware]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions]
updated: 2026-12-02
---
# withMiddleware()

## Bản chất

`withMiddleware()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Bootstrap execution model / Application configuration**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'tenant' => EnsureTenantIsActive::class,
        ]);

        $middleware->appendToGroup('web', SetRequestId::class);
    })
    ->create();

// Output: alias/group middleware được cấu hình trước route execution; thứ tự middleware trở thành request contract.
```

**Bản chất.** `withMiddleware()` điều chỉnh global middleware, groups, aliases và priority theo application bootstrap. Một middleware có thể chạy trước/sau auth, CSRF, throttling hoặc binding tùy vị trí.

**Khi dùng.** Đặt middleware ở đúng scope: global cho mọi request, group cho web/api, alias cho route cụ thể. Test order bằng request thật; alias tồn tại không chứng minh route đã dùng alias.

> [!WARNING]
> Khi kiểm tra, route cần auth/CSRF/throttle phải chạy middleware theo thứ tự đã định; test anonymous, forbidden và valid request để phát hiện alias có nhưng không được gắn hoặc priority bị đổi.

## Khi dùng

Đặt middleware ở đúng scope: global cho mọi request, group cho web/api, alias cho route cụ thể. Test order bằng request thật; alias tồn tại không chứng minh route đã dùng alias.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Application::configure()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure)
- [withProviders()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders)
- [withExceptions()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Bootstrap execution model / Application configuration**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
