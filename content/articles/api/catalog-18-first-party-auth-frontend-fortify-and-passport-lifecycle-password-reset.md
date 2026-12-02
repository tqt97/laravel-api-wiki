---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset
title: Password::reset()
summary: "Tra cứu Password::reset(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, password-reset]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker]
updated: 2026-12-02
---
# Password::reset()

## Bản chất

`Password::reset()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Bảng tổng quan API / Fortify authentication lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$status = Password::reset(
    $request->only('email', 'password', 'password_confirmation', 'token'),
    function (User $user, string $password): void {
        $user->forceFill([
            'password' => Hash::make($password),
            'remember_token' => Str::random(60),
        ])->save();

        // Revoke sessions/tokens theo policy của ứng dụng tại đây.
    },
);

// Output: token hợp lệ được consume và password được đổi; failure trả status code rõ.
```

**Bản chất.** `reset()` xác minh token/email, gọi callback đổi password và hoàn tất reset lifecycle. Việc đổi password không tự đồng nghĩa mọi session/API token đã bị revoke theo policy mong muốn.

**Khi dùng.** Validate password strength, invalidate remember/session/token nếu threat model yêu cầu, audit reset và thông báo user. Không trả token mới trực tiếp từ reset callback nếu chưa có decision về session takeover.

> [!IMPORTANT]
> Khi kiểm tra, sau reset, session/remember token/API token cũ phải còn hiệu lực hay bị revoke đúng theo policy đã công bố; không để callback ngầm tạo session takeover ngoài ý muốn.

## Khi dùng

Validate password strength, invalidate remember/session/token nếu threat model yêu cầu, audit reset và thông báo user. Không trả token mới trực tiếp từ reset callback nếu chưa có decision về session takeover.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Fortify::authenticateUsing()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing)
- [RateLimiter::for()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for)
- [Password::broker()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Bảng tổng quan API / Fortify authentication lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
