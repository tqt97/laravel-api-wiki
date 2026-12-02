---
id: catalog-02-http-security-security-headers-and-csp-content-security-policy
title: Content-Security-Policy
summary: "Tra cứu Content-Security-Policy: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, content-security-policy]
related: [catalog-02-http-security-security-headers-and-csp-vite-usecspnonce, catalog-02-http-security-security-headers-and-csp-vite-cspnonce, catalog-02-http-security-security-headers-and-csp-strict-transport-security]
updated: 2026-12-02
---
# Content-Security-Policy

## Bản chất

`Content-Security-Policy` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **Chọn header theo rủi ro / CSP: bắt đầu ở Report-Only**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$policy = "default-src 'self'; object-src 'none'; frame-ancestors 'none'; script-src 'self' 'nonce-{$nonce}'";

return $response->withHeader('Content-Security-Policy', $policy);
// Output: browser enforce policy; script không cùng origin hoặc không có nonce bị chặn.
```

**Bản chất.** `Content-Security-Policy` là browser policy trên response document; nó giới hạn nguồn script/style/connect/frame nhưng không sửa lỗi escaping, XSS server-side hay authorization. `frame-ancestors` kiểm soát ai được nhúng trang, khác `frame-src` là trang được tải frame nào.

**Khi dùng.** Bắt đầu bằng Report-Only để thu violation, sau đó enforce với allowlist hẹp/nonce/hash. Tách policy cho HTML và API, review Vite/HMR, analytics, payment, WebSocket và CDN trước khi bật production.

> [!WARNING]
> `unsafe-inline`, `unsafe-eval`, wildcard và `https:` toàn cục có thể làm policy gần như vô nghĩa. Test cả browser path thành công và asset bị chặn; header ở proxy/CDN có thể làm policy cuối khác Laravel.

## Khi dùng

Bắt đầu bằng Report-Only để thu violation, sau đó enforce với allowlist hẹp/nonce/hash. Tách policy cho HTML và API, review Vite/HMR, analytics, payment, WebSocket và CDN trước khi bật production.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Vite::useCspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-usecspnonce)
- [Vite::cspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-cspnonce)
- [Strict-Transport-Security](./catalog-02-http-security-security-headers-and-csp-strict-transport-security)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/security-headers-and-csp.md`.
- Bài nguồn: **Security response headers và Content Security Policy trong Laravel**; context: **Chọn header theo rủi ro / CSP: bắt đầu ở Report-Only**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
