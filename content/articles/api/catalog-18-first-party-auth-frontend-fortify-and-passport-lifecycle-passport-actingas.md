---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-passport-actingas
title: Passport::actingAs()
summary: "Tra cứu Passport::actingAs(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, passport-actingas]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker]
updated: 2026-12-02
---
# Passport::actingAs()

## Bản chất

`Passport::actingAs()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Passport::actingAs($user, ['orders:read']);

$response = $this->getJson('/api/orders');

// Output: test request có principal/scope giả lập; không tạo access token hoặc chạy key verification thật.
```

**Bản chất.** `actingAs()` là test helper để đặt OAuth-authenticated user và scopes trong request test. Nó bỏ qua một phần protocol path có thật.

**Khi dùng.** Dùng để test controller/policy nhanh. Tách test thật cho authorization-code/client-credentials, key loading, expiry, revoke, audience và scope middleware khi cần kiểm chứng OAuth integration.

> [!IMPORTANT]
> Passing với `actingAs()` không chứng minh token production được ký/parse/expire/revoke đúng.

> [!NOTE]
> Tách test helper authorization khỏi integration test grant/token. Nếu chỉ dùng `actingAs()`, lỗi key rotation, malformed JWT và expired token sẽ không bị phát hiện.

## Khi dùng

Dùng để test controller/policy nhanh. Tách test thật cho authorization-code/client-credentials, key loading, expiry, revoke, audience và scope middleware khi cần kiểm chứng OAuth integration.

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
