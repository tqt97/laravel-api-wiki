---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class
title: app(Concrete::class)
summary: "Tra cứu app(Concrete::class): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, app-concrete-class]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton, catalog-08-core-runtime-apis-container-providers-and-resolution-scoped]
updated: 2026-12-02
---
# app(Concrete::class)

## Bản chất

`app(Concrete::class)` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class Checkout
{
    public function __construct(private StripeGateway $gateway) {}
}

$checkout = app(Checkout::class);
// Output: Checkout được dựng nếu toàn bộ constructor dependency là concrete hoặc đã bind.
```

**Bản chất.** Container có thể tự dựng concrete class bằng reflection khi constructor có type rõ và mọi dependency đều resolve được. Interface, primitive config hoặc lựa chọn implementation không tự có đủ thông tin.

**Khi dùng.** Ưu tiên auto-resolution cho class nội bộ có dependency ổn định; thêm binding khi abstract cần implementation, lifetime hoặc factory riêng.

> [!NOTE]
> Test negative case bằng interface chưa bind hoặc primitive thiếu: expected result là resolution exception. Đừng thêm binding dư chỉ để che một constructor graph khó đọc.

## Khi dùng

Ưu tiên auto-resolution cho class nội bộ có dependency ổn định; thêm binding khi abstract cần implementation, lifetime hoặc factory riêng.

## Khi không dùng

Đừng thêm binding dư chỉ để che một constructor graph khó đọc.

## API liên quan

- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)
- [scoped()](./catalog-08-core-runtime-apis-container-providers-and-resolution-scoped)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Bảng tổng quan API / Binding và lifetime**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
