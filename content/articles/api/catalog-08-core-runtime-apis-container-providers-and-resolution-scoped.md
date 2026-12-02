---
id: catalog-08-core-runtime-apis-container-providers-and-resolution-scoped
title: scoped()
summary: "Tra cứu scoped(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Core Runtime
language: PHP
source: Laravel Framework 13.x / api-catalog/08-core-runtime-apis/container-providers-and-resolution.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, core-runtime-apis, scoped]
related: [catalog-08-core-runtime-apis-container-providers-and-resolution-app-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-bind-abstract-class-concrete-class, catalog-08-core-runtime-apis-container-providers-and-resolution-singleton]
updated: 2026-12-02
---
# scoped()

## Bản chất

`scoped()` là API được tách riêng từ bài **Service Container, Service Providers và dependency resolution**. Context nguồn: **Bảng tổng quan API / Binding và lifetime**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->app->scoped(TenantContext::class, fn () => new TenantContext);

// Middleware sau khi authenticate/authorize nạp context vào instance của lifecycle hiện tại.
$context = app(TenantContext::class);
$context->setTenantId($request->user()->tenant_id);

$one = app(TenantContext::class);
$two = app(TenantContext::class);
// Output: $one === $two trong một request/job; lifecycle sau nhận instance mới và không giữ tenant cũ.
```

**Bản chất.** `scoped()` cache instance trong request hoặc job lifecycle rồi flush ở lifecycle kế tiếp. Đây là lifetime phù hợp cho state cần nhất quán trong một execution nhưng không được rò sang execution khác.

**Khi dùng.** Dùng cho tenant context, per-job accumulator hoặc request-scoped service trong long-lived runtime. Nạp actor/tenant ở middleware hoặc application boundary sau khi authorization đã chạy; binding không nên tự gọi `request()->user()`.

> [!IMPORTANT]
> `scoped()` chỉ an toàn nếu runtime reset scope đúng và mọi execution path (HTTP, queue, CLI) đều khởi tạo context hợp lệ. Integration test phải chạy nhiều request/job trên cùng worker hoặc Octane process; test thêm path không có request để chắc binding không phụ thuộc hidden auth state.

## Khi dùng

Dùng cho tenant context, per-job accumulator hoặc request-scoped service trong long-lived runtime. Nạp actor/tenant ở middleware hoặc application boundary sau khi authorization đã chạy; binding không nên tự gọi `request()->user()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
