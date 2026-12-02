---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-passport-oauth2
title: Passport/OAuth2
summary: "Tra cứu Passport/OAuth2: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, passport-oauth2]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# Passport/OAuth2

## Bản chất

`Passport/OAuth2` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::middleware(['auth:api', 'scopes:orders-read'])
    ->get('/api/orders', ListOrdersController::class);
// Output: resource server yêu cầu access token và scope; client, grant, expiry và key lifecycle thuộc OAuth contract.
```

**Bản chất.** Passport triển khai OAuth2 cho delegated access: client và resource owner có lifecycle riêng, token được cấp theo grant/scope và resource server verify credential.

**Khi dùng.** Chọn khi có third-party client, consent, refresh/revoke hoặc delegated scope. Nếu chỉ cần browser first-party hoặc personal token, OAuth thường tạo surface vận hành lớn hơn cần thiết.

> [!NOTE]
> Đừng kiểm chứng Passport chỉ bằng controller feature test. Cần integration test grant, scope, expiry, revoke, redirect/state/PKCE và key rotation theo client type.

## Khi dùng

Chọn khi có third-party client, consent, refresh/revoke hoặc delegated scope. Nếu chỉ cần browser first-party hoặc personal token, OAuth thường tạo surface vận hành lớn hơn cần thiết.

## Khi không dùng

> [!NOTE] > Đừng kiểm chứng Passport chỉ bằng controller feature test.

## API liên quan

- [Auth::user()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user)
- [Auth::guard()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard)
- [auth](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Tách authentication và authorization / Auth APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
