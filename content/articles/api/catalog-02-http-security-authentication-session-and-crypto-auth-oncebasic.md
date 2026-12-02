---
id: catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic
title: Auth::onceBasic()
summary: "Tra cứu Auth::onceBasic(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, auth-oncebasic]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate, catalog-02-http-security-authentication-session-and-crypto-regeneratetoken]
updated: 2026-12-02
---
# Auth::onceBasic()

## Bản chất

`Auth::onceBasic()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Authentication không phải Authorization / Login bằng session guard**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

final class AuthenticateOnceWithBasicAuth
{
    public function handle(Request $request, Closure $next): Response
    {
        return Auth::onceBasic() ?: $next($request);
    }
}
// Output: credential sai nhận challenge; credential đúng đi tiếp mà không tạo session.
```

**Bản chất.** `Auth::onceBasic()` xác thực username/password cho đúng request hiện tại rồi bỏ qua session persistence. Basic Auth chỉ mã hóa credential bằng Base64, nên TLS mới là lớp bảo vệ dữ liệu trên đường truyền.

**Khi dùng.** Dùng cho endpoint nội bộ hoặc diagnostic có phạm vi hẹp, HTTPS bắt buộc, rate limit và credential rotation rõ ràng. Với API public, mobile hoặc SPA, chọn token/session flow có lifecycle phù hợp thay vì dùng Basic Auth như token tự chế.

> [!WARNING]
> Proxy phải được cấu hình rõ việc chuyển tiếp hoặc loại bỏ `Authorization`; tuyệt đối không log header này. Test cả challenge `401` kèm `WWW-Authenticate` và trường hợp credential hợp lệ không tạo session.

Gắn middleware vào route/group cần bảo vệ. `onceBasic()` trả về challenge/response khi credential sai hoặc request cần xác thực; nếu xác thực thành công nó cho request đi tiếp, nhưng không tạo session. Dùng HTTPS bắt buộc vì Basic Auth gửi credential ở mỗi request (Base64 không phải mã hóa); giới hạn cho công cụ nội bộ/diagnostic hoặc tích hợp phù hợp, thêm rate limit và không ghi `Authorization` header vào log. Với API công khai/mobile/SPA, chọn Sanctum hoặc Passport thay vì biến Basic Auth thành cơ chế token tự chế.

## Khi dùng

Dùng cho endpoint nội bộ hoặc diagnostic có phạm vi hẹp, HTTPS bắt buộc, rate limit và credential rotation rõ ràng. Với API public, mobile hoặc SPA, chọn token/session flow có lifecycle phù hợp thay vì dùng Basic Auth như token tự chế.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::logout()](./catalog-02-http-security-authentication-session-and-crypto-auth-logout)
- [invalidate()](./catalog-02-http-security-authentication-session-and-crypto-invalidate)
- [regenerateToken()](./catalog-02-http-security-authentication-session-and-crypto-regeneratetoken)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authentication-session-and-crypto.md`.
- Bài nguồn: **Authentication, Session, Hashing và Encryption**; context: **Authentication không phải Authorization / Login bằng session guard**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
