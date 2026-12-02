---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-instance-abstract-class-object
title: instance(Abstract::class, $object)
summary: "Tra cứu instance(Abstract::class, $object): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, instance-abstract-class-object]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# instance(Abstract::class, $object)

## Bản chất

`instance(Abstract::class, $object)` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$fake = new FakePaymentGateway;
$this->app->instance(PaymentGateway::class, $fake);
$resolved = app(PaymentGateway::class);
// Output: $resolved === $fake; factory/binding thông thường bị bypass.
```

**Bản chất.** `instance()` đặt object đã tạo sẵn làm binding hiện hành. Container không tạo object và không tự quản lý cleanup tài nguyên của object đó.

**Khi dùng.** Dùng cho test double, bootstrap object hoặc integration override có chủ đích.

> [!WARNING]
> Nếu object giữ file handle, socket hoặc connection, caller phải đóng/reset nó. Đừng đăng ký một instance chứa request state vào container dùng lâu hơn request.

## Khi dùng

Dùng cho test double, bootstrap object hoặc integration override có chủ đích.

## Khi không dùng

Đừng đăng ký một instance chứa request state vào container dùng lâu hơn request.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Bảng tổng quan API / Binding và lifetime**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
