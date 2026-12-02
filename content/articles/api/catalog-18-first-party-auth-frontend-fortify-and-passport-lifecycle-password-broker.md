---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker
title: Password::broker()
summary: "Tra cứu Password::broker(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, password-broker]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset]
updated: 2026-12-02
---
# Password::broker()

## Bản chất

`Password::broker()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Bảng tổng quan API / Fortify authentication lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$status = Password::broker()->sendResetLink([
    'email' => $request->string('email')->lower(),
]);

return back()->with('status', __($status));
// Output: broker trả status code; response nên không phân biệt email tồn tại hay không.
```

**Bản chất.** Password broker chọn user provider, token repository, expiry và reset notification configuration. Nó tạo/reset token flow, không authenticate user và không đặt password policy thay application.

**Khi dùng.** Dùng broker cho forgot-password flow có token expiry, single-use semantics, rate limit và notification delivery. Kiểm tra token hash/storage, URL host và queue mail; không đưa token vào log.

> [!NOTE]
> Token reset phải có expiry và single-use tiêu chí kiểm chứng: token đã consume hoặc hết hạn không được reset lần hai, còn response gửi reset không được xác nhận email có tồn tại.

## Khi dùng

Dùng broker cho forgot-password flow có token expiry, single-use semantics, rate limit và notification delivery. Kiểm tra token hash/storage, URL host và queue mail; không đưa token vào log.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Fortify::authenticateUsing()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing)
- [RateLimiter::for()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for)
- [Password::reset()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-reset)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Bảng tổng quan API / Fortify authentication lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
