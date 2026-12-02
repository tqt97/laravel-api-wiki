---
id: catalog-02-http-security-security-headers-and-csp-withheaders
title: withHeaders()
summary: "Tra cứu withHeaders(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withheaders]
related: [catalog-02-http-security-security-headers-and-csp-content-security-policy, catalog-02-http-security-security-headers-and-csp-vite-usecspnonce, catalog-02-http-security-security-headers-and-csp-vite-cspnonce]
updated: 2026-12-02
---
# withHeaders()

## Bản chất

`withHeaders()` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **HSTS, proxy TLS và subdomain / Response headers theo loại endpoint**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = response()->json(['ok' => true])
    ->withHeaders([
        'Cache-Control' => 'no-store',
        'X-Content-Type-Options' => 'nosniff',
    ]);

// Output: header đi cùng response hiện tại; không ảnh hưởng request khác.
```

**Bản chất.** `withHeaders()` trả về response đã gắn nhiều header cùng lúc. Nó phù hợp với response cụ thể hoặc middleware sau `$next($request)`; header không có hiệu lực nếu response không được return.

**Khi dùng.** Dùng cho chính sách có scope rõ như JSON nhạy cảm hoặc HTML cần CSP. Không dùng `no-store` đại trà cho asset public, và cần kiểm tra header cuối sau reverse proxy/CDN.

> [!NOTE]
> Header cuối có thể bị middleware, reverse proxy hoặc CDN ghi đè. Assert response ở edge cho `Cache-Control`, CSP, CORS và `Set-Cookie`; chỉ merge value do application kiểm soát, không copy toàn bộ header từ request client.

## Khi dùng

Dùng cho chính sách có scope rõ như JSON nhạy cảm hoặc HTML cần CSP. Không dùng `no-store` đại trà cho asset public, và cần kiểm tra header cuối sau reverse proxy/CDN.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
