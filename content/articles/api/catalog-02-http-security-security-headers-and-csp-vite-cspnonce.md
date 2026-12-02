---
id: catalog-02-http-security-security-headers-and-csp-vite-cspnonce
title: Vite::cspNonce()
summary: "Tra cứu Vite::cspNonce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, vite-cspnonce]
related: [catalog-02-http-security-security-headers-and-csp-content-security-policy, catalog-02-http-security-security-headers-and-csp-vite-usecspnonce, catalog-02-http-security-security-headers-and-csp-strict-transport-security]
updated: 2026-12-02
---
# Vite::cspNonce()

## Bản chất

`Vite::cspNonce()` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **CSP: bắt đầu ở Report-Only / Tích hợp nonce với Laravel Vite**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Facades\Vite;
$nonce = Vite::cspNonce();

echo "<script nonce=\"{$nonce}\">window.appReady = true;</script>";
// Output: inline script nhận cùng nonce đã được middleware đưa vào CSP header.
```

**Bản chất.** `cspNonce()` đọc nonce hiện tại để gắn vào inline script/style; gọi ngoài render request có thể trả thiếu context.

**Khi dùng.** Dùng trong Blade/HTML generation sau khi `useCspNonce()` đã chạy; không tự sinh nonce mới ở view và không lưu giá trị này vào cache dùng chung.

> [!NOTE]
> `cspNonce()` chỉ đọc nonce của request hiện tại. Gọi trước `useCspNonce()` hoặc dùng nonce từ request khác sẽ tạo mismatch giữa HTML và CSP header.

Laravel Vite cung cấp `Vite::useCspNonce()` và `Vite::cspNonce()`. Gọi trước khi render view để directive `@vite` thêm nonce vào script/style tags do Vite tạo; nếu dùng `@routes` của Ziggy, chuyển cùng nonce cho directive. Thẻ inline tự viết trong Blade không tự được Vite tạo, nên phải gắn nonce rõ ràng hoặc loại bỏ inline code.

```php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

final class AddContentSecurityPolicyHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        Vite::useCspNonce();
        // Output: nonce được tạo trong request scope để Blade/Vite dùng cùng giá trị trong response hiện tại.

        $response = $next($request);
        $nonce = Vite::cspNonce();

        return $response->withHeaders([
            'Content-Security-Policy-Report-Only' => implode('; ', [
                "default-src 'self'",
                "object-src 'none'",
                "base-uri 'self'",
                "frame-ancestors 'none'",
                "form-action 'self'",
                "script-src 'self' 'nonce-{$nonce}'",
                "style-src 'self' 'nonce-{$nonce}'",
            ]),
            'X-Content-Type-Options' => 'nosniff',
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
        ]);
    }
}
```

Đăng ký middleware ở route/group trả HTML cần policy, đặt trước view rendering để Vite biết nonce. Nếu HMR hoặc external resource cần thêm source, chỉnh directive có chủ đích. Khi enforcement, đổi tên header thành `Content-Security-Policy` sau khi đã thu hẹp violation; không duy trì hai policy khác nhau ngoài mục đích chuyển tiếp vì browser sẽ áp đồng thời và lấy policy nghiêm hơn.

## Khi dùng

Dùng trong Blade/HTML generation sau khi `useCspNonce()` đã chạy; không tự sinh nonce mới ở view và không lưu giá trị này vào cache dùng chung.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Content-Security-Policy](./catalog-02-http-security-security-headers-and-csp-content-security-policy)
- [Vite::useCspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-usecspnonce)
- [Strict-Transport-Security](./catalog-02-http-security-security-headers-and-csp-strict-transport-security)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/security-headers-and-csp.md`.
- Bài nguồn: **Security response headers và Content Security Policy trong Laravel**; context: **CSP: bắt đầu ở Report-Only / Tích hợp nonce với Laravel Vite**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
