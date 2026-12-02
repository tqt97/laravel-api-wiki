---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-refresh-token
title: Refresh token
summary: "Tra cứu Refresh token: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, refresh-token]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker]
updated: 2026-12-02
---
# Refresh token

## Bản chất

`Refresh token` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::asForm()->post($oauthUrl.'/oauth/token', [
    'grant_type' => 'refresh_token',
    'refresh_token' => $refreshToken,
    'client_id' => $clientId,
    'client_secret' => $clientSecret,
]);

// Output: provider cấp access token mới theo refresh policy; lỗi reuse/revoke phải buộc re-authenticate.
```

**Bản chất.** Refresh token kéo dài session OAuth mà không gửi credential gốc mỗi lần. Rotation, reuse detection, revoke và client authentication quyết định mức an toàn.

**Khi dùng.** Dùng secure storage, không đưa refresh token vào browser JS nếu threat model không cho phép. Khi refresh thất bại, phân biệt transient provider error với invalid/revoked token; không retry vô hạn.

> [!IMPORTANT]
> Nếu bật rotation, refresh token cũ phải bị vô hiệu sau lần dùng hợp lệ; reuse token cũ phải tạo security signal hoặc revoke family theo policy, không cấp thêm token âm thầm.

## Khi dùng

Dùng secure storage, không đưa refresh token vào browser JS nếu threat model không cho phép. Khi refresh thất bại, phân biệt transient provider error với invalid/revoked token; không retry vô hạn.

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
