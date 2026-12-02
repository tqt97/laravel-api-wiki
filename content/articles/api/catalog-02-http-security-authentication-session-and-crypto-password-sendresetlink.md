---
id: catalog-02-http-security-authentication-session-and-crypto-password-sendresetlink
title: Password::sendResetLink()
summary: "Tra cứu Password::sendResetLink(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, password-sendresetlink]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# Password::sendResetLink()

## Bản chất

`Password::sendResetLink()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Mã hóa dữ liệu có thể giải mã / Password reset broker**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Facades\Password;

$request->validate(['email' => ['required', 'email']]);
$status = Password::sendResetLink($request->only('email'));

// Dùng response/message không tiết lộ email có tài khoản hay không.
return back()->with('status', __($status));
// Output: status slug được trả về cho UI; không tiết lộ email có tồn tại.
```

**Bản chất.** `Password::sendResetLink()` trả status slug (không phải boolean); cấu hình broker trong `config/auth.php` xác định user provider, expiry, throttle và storage database/cache. Dùng message công khai đồng nhất cho email tồn tại/không tồn tại để giảm account enumeration; rate-limit endpoint theo IP và destination, tránh log token/link.

**Khi dùng.** Dùng ở request boundary để khởi động reset flow; luôn trả thông báo public đồng nhất và để broker xử lý expiry/throttle/token storage.

> [!NOTE]
> Password broker trả status slug, không trả reset token cho caller. Test user tồn tại/không tồn tại phải cho message và timing không làm lộ account; token/link chỉ tồn tại trong notification flow và không được log.

Với password reset database driver, lên lịch `auth:clear-resets` để xóa token hết hạn khỏi bảng; cleanup không thay expiry validation của broker, cũng không thay throttle/rate limit lúc yêu cầu link.

Password reset URL được tạo từ host của ứng dụng. Chỉ nhận host hợp lệ ở reverse proxy/web server và cấu hình `trustHosts` khi Laravel trực tiếp xử lý Host header; nếu không, request với host giả có thể dẫn tới link reset dùng domain của attacker:

```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->trustHosts(at: ['^app\\.example\\.com$'], subdomains: false);
})
// Output: host ngoài allowlist bị từ chối trong URL generation/request host validation.
```

Kiểm tra `APP_URL`, proxy host forwarding và generated URL trong production; không sửa request host từ input hoặc tin `X-Forwarded-Host` từ proxy chưa được trust.

Khi reset thành công, broker xác thực token/email và gọi callback cập nhật user. Hash password bằng `Hash::make`, rotate remember token, dispatch `PasswordReset` nếu cần side effect, rồi quyết định thu hồi session/token theo policy bảo mật. Link reset là bearer secret: HTTPS, expiry, trusted host, không analytics/log query token.

## Khi dùng

Dùng ở request boundary để khởi động reset flow; luôn trả thông báo public đồng nhất và để broker xử lý expiry/throttle/token storage.

## Khi không dùng

Dùng message công khai đồng nhất cho email tồn tại/không tồn tại để giảm account enumeration; rate-limit endpoint theo IP và destination, tránh log token/link.

## API liên quan

- [Auth::onceBasic()](./catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic)
- [Auth::logout()](./catalog-02-http-security-authentication-session-and-crypto-auth-logout)
- [invalidate()](./catalog-02-http-security-authentication-session-and-crypto-invalidate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authentication-session-and-crypto.md`.
- Bài nguồn: **Authentication, Session, Hashing và Encryption**; context: **Mã hóa dữ liệu có thể giải mã / Password reset broker**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
