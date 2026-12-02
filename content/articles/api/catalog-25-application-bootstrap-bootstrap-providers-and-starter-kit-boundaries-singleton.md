---
id: catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-singleton
title: singleton()
summary: "Tra cứu singleton(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Application Bootstrap
language: PHP
source: Laravel Framework 13.x / api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, application-bootstrap, singleton]
related: [catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders, catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware]
updated: 2026-12-02
---
# singleton()

## Bản chất

`singleton()` là API được tách riêng từ bài **Bootstrap, providers và starter kit boundaries**. Context nguồn: **Service provider lifecycle / Deferred loading và process boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->singleton(PaymentsClient::class, fn (Application $app) => new PaymentsClient(
    config('services.payments.base_url'),
));

$this->app->scoped(RequestMetrics::class, fn () => new RequestMetrics());
// Output: singleton sống theo container; scoped được reset theo lifecycle request/job phù hợp.
```

**Bản chất.** `singleton()` giữ cùng instance trong container lifetime; `scoped()` phù hợp state cần tồn tại trong một request/job lifecycle nhưng không rò sang request/job kế tiếp ở long-lived worker.

**Khi dùng.** Không đặt actor, tenant, request ID hoặc mutable request data vào singleton. Với Octane/queue, test nhiều request/job liên tiếp để phát hiện state leakage và reset hook sai.

> [!WARNING]
> Khi kiểm tra, request/job A không được nhìn thấy tenant, actor hoặc correlation ID của request/job B khi chạy cùng worker; nếu có, lifetime binding đang sai hoặc object giữ mutable state.

## Khi dùng

Không đặt actor, tenant, request ID hoặc mutable request data vào singleton. Với Octane/queue, test nhiều request/job liên tiếp để phát hiện state leakage và reset hook sai.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Application::configure()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-application-configure)
- [withProviders()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withproviders)
- [withMiddleware()](./catalog-25-application-bootstrap-bootstrap-providers-and-starter-kit-boundaries-withmiddleware)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/25-application-bootstrap/bootstrap-providers-and-starter-kit-boundaries.md`.
- Bài nguồn: **Bootstrap, providers và starter kit boundaries**; context: **Service provider lifecycle / Deferred loading và process boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
