---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing
title: Fortify::authenticateUsing()
summary: "Tra cứu Fortify::authenticateUsing(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, fortify-authenticateusing]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset]
updated: 2026-12-02
---
# Fortify::authenticateUsing()

## Bản chất

`Fortify::authenticateUsing()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Bảng tổng quan API / Fortify authentication lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Fortify::authenticateUsing(function (Request $request): ?User {
    $user = User::query()
        ->where('email', $request->string('email')->lower())
        ->first();

    return $user && Hash::check($request->string('password'), $user->password)
        ? $user
        : null;
});
// Output: Fortify nhận User khi credential hợp lệ; null đi qua failure/throttle flow của Fortify.
```

**Bản chất.** Callback là authentication seam: nó nhận request và trả principal hoặc `null`. Nó không nên tự tạo session, trả token hay quyết định resource permission.

**Khi dùng.** Dùng khi credential lookup cần logic đặc thù như legacy identifier, tenant-aware provider hoặc account state. Giữ failure behavior đồng nhất để không leak email existence; không log password và không bypass password hash verification.

> [!WARNING]
> Custom callback có thể vô tình bỏ MFA, lockout, email verification hoặc password rehash. Chỉ thay đúng seam cần thiết và test toàn bộ login pipeline.

> [!IMPORTANT]
> Khi kiểm tra, credential sai, user không tồn tại và user bị khóa phải có failure response/thời gian quan sát tương đương; callback không được leak account existence qua status hoặc message.

## Khi dùng

Dùng khi credential lookup cần logic đặc thù như legacy identifier, tenant-aware provider hoặc account state. Giữ failure behavior đồng nhất để không leak email existence; không log password và không bypass password hash verification.

## Khi không dùng

Nó không nên tự tạo session, trả token hay quyết định resource permission.

## API liên quan

- [RateLimiter::for()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for)
- [Password::broker()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker)
- [Password::reset()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Bảng tổng quan API / Fortify authentication lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
