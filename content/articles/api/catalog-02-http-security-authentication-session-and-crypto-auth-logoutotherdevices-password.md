---
id: catalog-02-http-security-authentication-session-and-crypto-auth-logoutotherdevices-password
title: Auth::logoutOtherDevices($password)
summary: "Tra cứu Auth::logoutOtherDevices($password): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, auth-logoutotherdevices-password]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# Auth::logoutOtherDevices($password)

## Bản chất

`Auth::logoutOtherDevices($password)` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Login bằng session guard / Logout và thu hồi session**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$currentPassword = $request->validate([
    'current_password' => ['required', 'current_password'],
])['current_password'];

Auth::logoutOtherDevices($currentPassword);
// Output: session ở thiết bị khác bị invalidated theo auth.session; session hiện tại tiếp tục hoạt động.
```

**Bản chất.** `logoutOtherDevices()` xác minh password hiện tại rồi invalidates các session khác của user; nó phụ thuộc session guard, password hash và `auth.session` middleware để nhận diện session version.

**Khi dùng.** Dùng sau đổi password hoặc khi user muốn thu hồi các phiên khác. Thông báo rõ các bearer token, remember token hoặc session của hệ thống khác có thể không bị thu hồi; xử lý chúng ở credential store tương ứng.

> [!WARNING]
> Không nhận password thô qua log/analytics và không gọi API này như “logout mọi nơi” nếu app có nhiều guard/token store. Test session hiện tại, session khác, remember-me và request đồng thời.

Với hành động rủi ro cao, yêu cầu recent password confirmation riêng với `auth`:

```php
Route::put('/settings/api-keys', ApiKeyController::class)
    ->middleware(['auth', 'password.confirm']);
// Output: chỉ user đã đăng nhập và vừa xác nhận password mới tới controller.
```

Laravel lưu timestamp xác nhận trong session; khoảng thời gian hiệu lực điều chỉnh bằng `auth.password_timeout` (mặc định theo config ứng dụng). Cấu hình route hiển thị/nhận password confirmation và throttle endpoint đó. Đây là step-up cho session password-based; ứng dụng dùng SSO/passkey/MFA cần thiết kế re-auth theo cơ chế identity của mình.

## Khi dùng

Dùng sau đổi password hoặc khi user muốn thu hồi các phiên khác. Thông báo rõ các bearer token, remember token hoặc session của hệ thống khác có thể không bị thu hồi; xử lý chúng ở credential store tương ứng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::onceBasic()](./catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic)
- [Auth::logout()](./catalog-02-http-security-authentication-session-and-crypto-auth-logout)
- [invalidate()](./catalog-02-http-security-authentication-session-and-crypto-invalidate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authentication-session-and-crypto.md`.
- Bài nguồn: **Authentication, Session, Hashing và Encryption**; context: **Login bằng session guard / Logout và thu hồi session**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
