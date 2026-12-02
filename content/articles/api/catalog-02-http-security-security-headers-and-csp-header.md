---
id: catalog-02-http-security-security-headers-and-csp-header
title: header()
summary: "Tra cứu header(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, header]
related: [catalog-02-http-security-security-headers-and-csp-content-security-policy, catalog-02-http-security-security-headers-and-csp-vite-usecspnonce, catalog-02-http-security-security-headers-and-csp-vite-cspnonce]
updated: 2026-12-02
---
# header()

## Bản chất

`header()` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **HSTS, proxy TLS và subdomain / Response headers theo loại endpoint**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = response('download-ready')
    ->header('Content-Disposition', 'inline')
    ->header('X-Content-Type-Options', 'nosniff');

// Output: mỗi lần gọi đặt hoặc thay giá trị của một header trên response.
```

**Bản chất.** `header($name, $value)` là dạng đặt một header đơn lẻ trên response. Laravel không tự kiểm tra policy của value; ứng dụng phải chịu trách nhiệm syntax và security semantics.

**Khi dùng.** Dùng khi chỉ một header cần thay đổi hoặc value được tính theo request. Với policy chung, middleware chuyên biệt dễ audit hơn; không phản chiếu nguyên trạng header do client gửi vào response.

> [!NOTE]
> Test header value khi response đi qua exception path, redirect và reverse proxy; một lần `header()` đúng ở controller chưa chứng minh mọi đường trả response đều có policy. Header lặp lại nhiều route nên đưa vào middleware để có một nơi audit.

| Endpoint | Hướng cấu hình | Vì sao |
| --- | --- | --- |
| HTML có đăng nhập | CSP, HSTS (HTTPS), `nosniff`, Referrer-Policy; cookie session Secure/HttpOnly/SameSite | Browser document và credential boundary |
| JSON chứa dữ liệu riêng tư/token | `Cache-Control: no-store` phù hợp; content type JSON; không echo request secrets | Ngăn cache ngoài ý muốn và MIME confusion |
| Public immutable asset | Cache có thời hạn/versioning; không bắt buộc `no-store` | Tối ưu cache public không đồng nghĩa lộ dữ liệu |
| Download nhạy cảm | Authorization trước stream, `private`/`no-store` tùy dữ liệu, filename/content type rõ | Không để proxy/browser chia sẻ file nhầm |
| CORS response | CORS allowlist/credentials và `Vary: Origin` theo policy | CORS điều khiển browser cross-origin; không phải CSP hoặc authorization |

Tránh thêm header tùy tiện qua middleware global nếu chỉ một nhóm route cần. Middleware có thể dùng `withHeaders()`/`header()` trên response; proxy/CDN có thể xóa hoặc ghi đè headers, nên xác minh response cuối ở edge. Không gửi CSP/HSTS như giải pháp cho lỗi authorization hoặc CSRF.

## Khi dùng

Dùng khi chỉ một header cần thay đổi hoặc value được tính theo request. Với policy chung, middleware chuyên biệt dễ audit hơn; không phản chiếu nguyên trạng header do client gửi vào response.

## Khi không dùng

| Endpoint | Hướng cấu hình | Vì sao | | --- | --- | --- | | HTML có đăng nhập | CSP, HSTS (HTTPS), `nosniff`, Referrer-Policy; cookie session Secure/HttpOnly/SameSite | Browser document và credential boundary | | JSON chứa dữ liệu riêng tư/token | `Cache-Control: no-store` phù hợp; content type JSON; không echo request secrets | Ngăn cache ngoài ý muốn và MIME confusion | | Public immutable asset | Cache có thời hạn/versioning; không bắt buộc `no-store` | Tối ưu cache public không đồng nghĩa lộ dữ liệu | | Download nhạy cảm | Authorization trước stream, `private`/`no-store` tùy dữ liệu, filename/content type rõ | Không để proxy/browser chia sẻ file nhầm | | CORS response | CORS allowlist/credentials và `Vary: Origin` theo policy | CORS điều khiển browser cross-origin; không phải CSP hoặc authorization | Tránh thêm header tùy tiện qua middleware global nếu chỉ một nhóm route cần.

## API liên quan

- [Content-Security-Policy](./catalog-02-http-security-security-headers-and-csp-content-security-policy)
- [Vite::useCspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-usecspnonce)
- [Vite::cspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-cspnonce)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/security-headers-and-csp.md`.
- Bài nguồn: **Security response headers và Content Security Policy trong Laravel**; context: **HSTS, proxy TLS và subdomain / Response headers theo loại endpoint**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
