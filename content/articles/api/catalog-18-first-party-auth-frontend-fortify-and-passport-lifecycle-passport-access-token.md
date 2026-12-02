---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-passport-access-token
title: Passport access token
summary: "Tra cứu Passport access token: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, passport-access-token]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker]
updated: 2026-12-02
---
# Passport access token

## Bản chất

`Passport access token` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withToken($accessToken)
    ->acceptJson()
    ->get($resourceServerUrl.'/api/orders');

// Output: resource server xác minh bearer token theo Passport key/config; token hết hạn/revoke phải bị từ chối.
```

**Bản chất.** Access token là credential delegated cho resource server. Key material, issuer/audience, expiry, revoke, client và user principal đều là các phần của lifecycle.

**Khi dùng.** Chỉ cấp scope tối thiểu, TTL phù hợp và lưu token an toàn. Resource server không nên tin client tự khai user ID trong body; identity phải đến từ verified token.

> [!WARNING]
> Khi kiểm tra, expired, revoked, wrong audience và signature bằng key cũ phải fail trước controller; chỉ token hợp lệ mới được resolve principal từ claim đã verify.

## Khi dùng

Chỉ cấp scope tối thiểu, TTL phù hợp và lưu token an toàn. Resource server không nên tin client tự khai user ID trong body; identity phải đến từ verified token.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Fortify::authenticateUsing()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing)
- [RateLimiter::for()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for)
- [Password::broker()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
