---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth
title: auth
summary: "Tra cứu auth: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, auth]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie]
updated: 2026-12-02
---
# auth

## Bản chất

`auth` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::middleware('auth:web')->group(function (): void {
    Route::get('/orders/{order}', ShowOrderController::class);
});
// Output: request chưa authenticated bị chặn trước controller; resource authorization vẫn phải chạy trong controller/policy.
```

**Bản chất.** Middleware xác nhận request có principal theo guard và chuyển flow sang unauthenticated response nếu không có. Nó không biết ownership, tenant, role hay action-specific permission.

**Khi dùng.** Đặt middleware ở route group để bảo vệ boundary đồng nhất. Với API, xác định rõ response 401/redirect và không để browser middleware behavior bị áp nhầm cho machine client.

> [!NOTE]
> Khi kiểm tra, anonymous request phải bị chặn trước controller; authenticated user không có quyền trên resource vẫn phải nhận 403/404 theo contract riêng. Hai case không được gộp thành một assertion.

## Khi dùng

Đặt middleware ở route group để bảo vệ boundary đồng nhất. Với API, xác định rõ response 401/redirect và không để browser middleware behavior bị áp nhầm cho machine client.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::user()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user)
- [Auth::guard()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard)
- [Sanctum SPA cookie](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Tách authentication và authorization / Auth APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
