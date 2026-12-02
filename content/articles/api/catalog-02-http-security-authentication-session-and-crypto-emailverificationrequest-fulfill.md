---
id: catalog-02-http-security-authentication-session-and-crypto-emailverificationrequest-fulfill
title: EmailVerificationRequest::fulfill()
summary: "Tra cứu EmailVerificationRequest::fulfill(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, emailverificationrequest-fulfill]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# EmailVerificationRequest::fulfill()

## Bản chất

`EmailVerificationRequest::fulfill()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **2FA/TOTP với Laravel Fortify / Email verification**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// User implements MustVerifyEmail; register flow phát Registered event.
Route::get('/email/verify/{id}/{hash}', function (EmailVerificationRequest $request) {
    $request->fulfill(); // xác minh id/hash, mark verified, phát Verified event
    return redirect('/dashboard');
})->middleware(['auth', 'signed'])->name('verification.verify');

Route::get('/billing', BillingController::class)
    ->middleware(['auth', 'verified']);
// Output: request hợp lệ được fulfill và redirect; auth/signature sai bị chặn.
```

**Bản chất.** `verified` middleware yêu cầu email đã xác minh và chuyển hướng về route notice đã đặt tên; nó không thay authorization/resource policy. `EmailVerificationRequest::fulfill()` xử lý hash/ID và phát `Verified`; route phải có `auth` + `signed`.

**Khi dùng.** Dùng `fulfill()` trên route signed có `auth` để hoàn tất verification; dùng `verified` trên route yêu cầu email đã xác minh. Vẫn phải chạy Policy/tenant scope cho resource sau bước này.

> [!NOTE]
> Test guest, signed URL hết hạn/sai signature, user đã verified và user khác actor. `fulfill()` chỉ hoàn tất email-verification state của principal hiện tại; request sau đó vẫn phải chạy policy/tenant check cho resource.

`verified` middleware yêu cầu email đã xác minh và chuyển hướng về route notice đã đặt tên; nó không thay authorization/resource policy. `EmailVerificationRequest::fulfill()` xử lý hash/ID và phát `Verified`; route phải có `auth` + `signed`. Resend link cần throttle. Nếu email thay đổi, reset trạng thái verification theo rule của model/domain.

Notification mặc định tạo temporary signed URL với expiry từ `auth.verification.expire` (mặc định 60 phút). Nếu override `VerifyEmail::createUrlUsing()`, giữ cả expiry, signature, user ID và hash email; không tạo link chỉ dựa trên ID hoặc URL không hết hạn. Đồng bộ `APP_URL`/trusted hosts để link gửi qua email luôn dùng domain chuẩn.

## Khi dùng

Dùng `fulfill()` trên route signed có `auth` để hoàn tất verification; dùng `verified` trên route yêu cầu email đã xác minh. Vẫn phải chạy Policy/tenant scope cho resource sau bước này.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::onceBasic()](./catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic)
- [Auth::logout()](./catalog-02-http-security-authentication-session-and-crypto-auth-logout)
- [invalidate()](./catalog-02-http-security-authentication-session-and-crypto-invalidate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authentication-session-and-crypto.md`.
- Bài nguồn: **Authentication, Session, Hashing và Encryption**; context: **2FA/TOTP với Laravel Fortify / Email verification**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
