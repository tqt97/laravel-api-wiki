---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-boot
title: boot()
summary: "Tra cứu boot(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, boot]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# boot()

## Bản chất

`boot()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Resolve và invoke / Service Provider lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class BillingServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->loadMigrationsFrom(__DIR__.'/../database/migrations');
        Gate::policy(Invoice::class, InvoicePolicy::class);
    }
}
// Output: tích hợp chạy sau register phase, khi bindings của provider đã sẵn sàng.
```

**Bản chất.** `boot()` chạy sau khi tất cả provider đã register, phù hợp route, event, policy, migration/view registration cần dependency đã đăng ký.

**Khi dùng.** Dùng cho framework integration, không dùng cho nghiệp vụ request hay side effect tạo dữ liệu.

> [!IMPORTANT]
> `boot()` không phải “một lần duy nhất trong đời app”. Worker/release command có thể boot nhiều process; mọi registration phải idempotent và lazy nếu có external I/O.

## Khi dùng

Dùng cho framework integration, không dùng cho nghiệp vụ request hay side effect tạo dữ liệu.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
