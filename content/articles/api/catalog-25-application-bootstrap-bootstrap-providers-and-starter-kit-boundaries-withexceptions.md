---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withexceptions
title: withExceptions()
summary: "Tra cứu withExceptions(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, withexceptions]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware]
updated: 2026-12-02
---
# withExceptions()

## Bản chất

`withExceptions()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Bootstrap execution model / Application configuration**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (OrderNotFound $exception, Request $request) {
            return response()->json([
                'code' => 'order_not_found',
                // Middleware đã validate/normalize request_id trước boundary này.
                'request_id' => $request->attributes->get('request_id', 'unavailable'),
            ], 404);
        });
    })
    ->create();

// Output: exception mapping có representation rõ; internal stack/secret không bị lộ ra client.
```

**Bản chất.** `withExceptions()` cấu hình report/render/ignore behavior của exception handler. Rendering là transport contract; reporting/telemetry là operational contract khác.

**Khi dùng.** Map domain exception sang status/code ổn định, giữ correlation ID đã redact và report unexpected exception. Không catch/render mọi exception thành 200 hoặc trả `$exception->getMessage()` cho client.

> [!IMPORTANT]
> Khi kiểm tra, expected domain error phải giữ status/code contract; unexpected error phải được report với correlation ID nhưng response không lộ stack, secret hoặc SQL.

## Khi dùng

Map domain exception sang status/code ổn định, giữ correlation ID đã redact và report unexpected exception. Không catch/render mọi exception thành 200 hoặc trả `$exception->getMessage()` cho client.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Application::configure()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure)
- [withProviders()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders)
- [withMiddleware()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Bootstrap execution model / Application configuration**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
