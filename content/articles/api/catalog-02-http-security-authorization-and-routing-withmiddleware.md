---
id: catalog-02-http-security-authorization-and-routing-withmiddleware
title: withMiddleware()
summary: "Tra cứu withMiddleware(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authorization-and-routing.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withmiddleware]
related: [catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments, catalog-02-http-security-authorization-and-routing-gate-denies, catalog-02-http-security-authorization-and-routing-gate-authorize]
updated: 2026-12-02
---
# withMiddleware()

## Bản chất

`withMiddleware()` là API được tách riêng từ bài **Authorization, route middleware và request limits**. Context nguồn: **Gate và Policy / Route middleware và Laravel 13 attributes**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->alias([
        'tenant.ready' => EnsureTenantIsResolved::class,
    ]);
    $middleware->appendToGroup('api', EnsureTenantIsResolved::class);
});
// Output: alias/group được đăng ký trong bootstrap; phạm vi ảnh hưởng toàn app.
```

**Bản chất.** `withMiddleware()` cấu hình alias/group/priority ở bootstrap; phạm vi có thể là toàn ứng dụng.


**Khi dùng.** Dùng ở bootstrap để cấu hình alias/group/priority; review blast radius vì thay đổi có thể ảnh hưởng toàn app.

> [!NOTE]
> `withMiddleware()` tác động lúc bootstrap nên có thể đổi cả route không nằm trong feature đang sửa. Sau khi thêm alias/group/priority, kiểm tra `route:list`, guest/authenticated flow và thứ tự binding → authorization trên ít nhất một route đại diện mỗi group.

| API | Tác dụng | Giới hạn |
| --- | --- | --- |
| `->middleware('auth')` | Yêu cầu principal đã xác thực | Không có resource-level authorization |
| `->middleware('can:update,post')` / `->can('update', 'post')` | Gọi ability/policy trước controller | Route param/binding phải đúng tên và scope |
| `->middleware('throttle:uploads')` | Áp named rate limiter | Driver/cache phải hợp topology |
| `->middleware('signed')` | Xác nhận chữ ký URL | Không chứng minh quyền hiện tại hoặc chặn replay tự động |
| `#[Middleware('auth')]` | Khai báo middleware trên controller/action (Laravel 13) | Xác minh thứ tự, alias/exclusion và hỗ trợ version |
| `#[Authorize('update', 'post')]` | Gắn policy authorization vào action (Laravel 13) | Không thay policy và tenant scope đúng |

Laravel 13 attributes giảm cấu hình rời rạc nhưng route vẫn là public contract; rà middleware đã resolve bằng route:list/HTTP tests.

## Khi dùng

Dùng ở bootstrap để cấu hình alias/group/priority; review blast radius vì thay đổi có thể ảnh hưởng toàn app.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Gate::allows($ability, $arguments)](./catalog-02-http-security-authorization-and-routing-gate-allows-ability-arguments)
- [Gate::denies(...)](./catalog-02-http-security-authorization-and-routing-gate-denies)
- [Gate::authorize(...)](./catalog-02-http-security-authorization-and-routing-gate-authorize)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authorization-and-routing.md`.
- Bài nguồn: **Authorization, route middleware và request limits**; context: **Gate và Policy / Route middleware và Laravel 13 attributes**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
