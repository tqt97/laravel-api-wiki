---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-singleton
title: singleton()
summary: "Tra cứu singleton(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, singleton]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-scoped]
updated: 2026-12-02
---
# singleton()

## Bản chất

`singleton()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->singleton(PaymentGateway::class, fn (Application $app) =>
    new StripeGateway($app['config']['services.stripe.secret'])
);

$a = app(PaymentGateway::class);
$b = app(PaymentGateway::class);
// Output: $a === $b trong cùng application container/process.
```

**Bản chất.** `singleton()` cache instance sau lần resolve đầu tiên trong application container. Instance có thể sống qua nhiều request/job khi runtime là long-lived.

**Khi dùng.** Dùng cho immutable configuration, client process-wide an toàn hoặc registry không chứa user/request state.

> [!WARNING]
> Không giữ authenticated user, tenant, request header hoặc job-specific mutable state trong singleton. Trên Octane/worker, test hai lifecycle liên tiếp để phát hiện state leak.

## Khi dùng

Dùng cho immutable configuration, client process-wide an toàn hoặc registry không chứa user/request state.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [scoped()](./catalog-08-core-runtime-apis-container-providers-and-resolution-scoped)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Bảng tổng quan API / Binding và lifetime**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
