---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-register
title: register()
summary: "Tra cứu register(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, register]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# register()

## Bản chất

`register()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Resolve và invoke / Service Provider lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class BillingServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(PaymentGateway::class, StripeGateway::class);
    }
}
// Output: binding được đăng ký trong register phase trước boot phase.
```

**Bản chất.** `register()` dành cho container binding và cấu hình tối thiểu để provider khác có thể resolve service. Tránh resolve service cần provider khác đã boot hoặc thực hiện I/O ở đây.

**Khi dùng.** Đăng ký binding, singleton/scoped, config merge và factory lazy.

> [!WARNING]
> Provider cũng được boot khi chạy `route:cache`, worker startup hoặc deploy. Network/DB I/O trong `register()` làm startup và cache command phụ thuộc external service.

## Khi dùng

Đăng ký binding, singleton/scoped, config merge và factory lazy.

## Khi không dùng

Tránh resolve service cần provider khác đã boot hoặc thực hiện I/O ở đây.

## API liên quan

- [app(Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class)
- [bind(Abstract::class, Concrete::class)](./catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class)
- [singleton()](./catalog-08-core-runtime-apis-container-providers-and-resolution-singleton)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/08-core-runtime-apis/container-providers-and-resolution.md`.
- Bài nguồn: **Service Container, Service Providers và dependency resolution**; context: **Resolve và invoke / Service Provider lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
