---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for
title: RateLimiter::for()
summary: "Tra cứu RateLimiter::for(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, ratelimiter-for]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset]
updated: 2026-12-02
---
# RateLimiter::for()

## Bản chất

`RateLimiter::for()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Bảng tổng quan API / Fortify authentication lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
RateLimiter::for('login', function (Request $request): Limit {
    return Limit::perMinute(5)->by(
        Str::lower($request->string('email')).'|'.$request->ip()
    );
});
// Output: login attempts bị giới hạn theo identity + network key; key design quyết định khả năng bypass/false positive.
```

**Bản chất.** Rate limiter là admission control cho attempts, không phải account lock state và không thay credential validation.

**Khi dùng.** Kết hợp identity key, IP/device signal và tenant context theo threat model. Đừng dùng email-only key khiến attacker khóa account; đừng dùng IP-only key khiến một NAT bị khóa chung.

> [!WARNING]
> Khi kiểm tra, thử nhiều email trên một IP và một email qua nhiều IP; limiter phải giảm brute-force nhưng không biến một request attacker thành account lockout vô hạn.

## Khi dùng

Kết hợp identity key, IP/device signal và tenant context theo threat model. Đừng dùng email-only key khiến attacker khóa account; đừng dùng IP-only key khiến một NAT bị khóa chung.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Fortify::authenticateUsing()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing)
- [Password::broker()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker)
- [Password::reset()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Bảng tổng quan API / Fortify authentication lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
