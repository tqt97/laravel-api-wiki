---
id: catalog-02-http-security-authentication-session-and-crypto-regeneratetoken
title: regenerateToken()
summary: "Tra cứu regenerateToken(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, regeneratetoken]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# regenerateToken()

## Bản chất

`regenerateToken()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Login bằng session guard / Logout và thu hồi session**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/');
}
// Output: principal hiện tại bị logout, session state bị xóa và CSRF token được xoay.
```

**Bản chất.** Ba API xử lý ba lớp khác nhau: `Auth::logout()` bỏ principal khỏi guard, `invalidate()` xóa session data và xoay session ID, còn `regenerateToken()` thay CSRF token. Một API không tự làm thay phần còn lại.

**Khi dùng.** Dùng cùng nhau ở web logout sau khi đã xác định session guard; nếu ứng dụng giữ state logout/audit riêng, ghi event trước khi invalidate. Logout web không revoke Sanctum/Passport bearer token.

> [!NOTE]
> Test session cũ không còn truy cập được, CSRF token cũ bị từ chối và request API token vẫn theo lifecycle riêng. Không dùng `flush()` thay logout hoặc xóa global session store.

Đổi mật khẩu xong, `Auth::logoutOtherDevices($currentPassword)` có thể thu hồi session trên thiết bị khác. Bật `auth.session` middleware trên route group phù hợp và yêu cầu user xác nhận password hiện tại. Với API token, thu hồi token theo token store; logout web session không tự revoke mọi bearer token.

## Khi dùng

Dùng cùng nhau ở web logout sau khi đã xác định session guard; nếu ứng dụng giữ state logout/audit riêng, ghi event trước khi invalidate. Logout web không revoke Sanctum/Passport bearer token.

## Khi không dùng

Không dùng `flush()` thay logout hoặc xóa global session store.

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
