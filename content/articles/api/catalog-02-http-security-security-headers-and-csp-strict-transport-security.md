---
id: catalog-02-http-security-security-headers-and-csp-strict-transport-security
title: Strict-Transport-Security
summary: "Tra cứu Strict-Transport-Security: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, strict-transport-security]
related: [catalog-02-http-security-security-headers-and-csp-content-security-policy, catalog-02-http-security-security-headers-and-csp-vite-usecspnonce, catalog-02-http-security-security-headers-and-csp-vite-cspnonce]
updated: 2026-12-02
---
# Strict-Transport-Security

## Bản chất

`Strict-Transport-Security` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **Tích hợp nonce với Laravel Vite / HSTS, proxy TLS và subdomain**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return $response->withHeader(
    'Strict-Transport-Security',
    'max-age=300',
);
// Output: browser ghi nhớ chỉ truy cập host qua HTTPS trong 300 giây.
```

**Bản chất.** HSTS là policy do browser ghi nhớ sau khi nhận qua HTTPS; nó không mã hóa request đầu tiên, không sửa TLS certificate và không áp dụng cho client không phải browser. `includeSubDomains` mở rộng blast radius sang toàn bộ subdomain.

**Khi dùng.** Rollout `max-age` ngắn trước, theo dõi redirect/certificate/custom domain, rồi tăng dần. Chỉ dùng `includeSubDomains`/preload khi toàn bộ hostname thuộc trust boundary và có HTTPS ổn định.

> [!WARNING]
> Gửi HSTS qua HTTP không tạo protection và bật preload sai có thể làm domain không thể truy cập cho tới khi policy hết hạn. Test header ở edge HTTPS thật, không chỉ response trong app.

## Khi dùng

Rollout `max-age` ngắn trước, theo dõi redirect/certificate/custom domain, rồi tăng dần. Chỉ dùng `includeSubDomains`/preload khi toàn bộ hostname thuộc trust boundary và có HTTPS ổn định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Content-Security-Policy](./catalog-02-http-security-security-headers-and-csp-content-security-policy)
- [Vite::useCspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-usecspnonce)
- [Vite::cspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-cspnonce)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/security-headers-and-csp.md`.
- Bài nguồn: **Security response headers và Content Security Policy trong Laravel**; context: **Tích hợp nonce với Laravel Vite / HSTS, proxy TLS và subdomain**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
