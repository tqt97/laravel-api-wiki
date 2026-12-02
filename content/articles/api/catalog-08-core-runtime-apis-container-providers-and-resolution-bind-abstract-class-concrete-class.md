---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class
title: bind(Abstract::class, Concrete::class)
summary: "Tra cứu bind(Abstract::class, Concrete::class): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, bind-abstract-class-concrete-class]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton, catalog-08-core-runtime-apis-container-providers-and-resolution-scoped]
updated: 2026-12-02
---
# bind(Abstract::class, Concrete::class)

## Bản chất

`bind(Abstract::class, Concrete::class)` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->bind(PaymentGateway::class, StripeGateway::class);
$first = app(PaymentGateway::class);
$second = app(PaymentGateway::class);
// Output: cả hai là StripeGateway nhưng $first !== $second.
```

**Bản chất.** `bind()` map abstract sang implementation/factory và tạo resolution mới cho mỗi lần gọi. Nó không tự reset static state, connection hoặc external client bên trong implementation.

**Khi dùng.** Dùng cho stateless service, strategy hoặc dependency cần instance mới. Nếu reuse instance là contract, chọn `singleton()` hoặc `scoped()` thay vì tự cache trong class.

> [!WARNING]
> `bind()` không đồng nghĩa isolation. Nếu `StripeGateway` giữ static client hoặc global mutable state, hai instance vẫn có thể chia sẻ state ngoài container.

## Khi dùng

Dùng cho stateless service, strategy hoặc dependency cần instance mới. Nếu reuse instance là contract, chọn `singleton()` hoặc `scoped()` thay vì tự cache trong class.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)
- [scoped()](./catalog-08-core-runtime-apis-container-providers-and-resolution-scoped)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Bảng tổng quan API / Binding và lifetime**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
