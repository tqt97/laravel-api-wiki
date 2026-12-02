---
id: catalog-02-http-security-security-headers-and-csp-vite-usecspnonce
title: Vite::useCspNonce()
summary: "Tra cứu Vite::useCspNonce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/security-headers-and-csp.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, vite-usecspnonce]
related: [catalog-02-http-security-security-headers-and-csp-content-security-policy, catalog-02-http-security-security-headers-and-csp-vite-cspnonce, catalog-02-http-security-security-headers-and-csp-strict-transport-security]
updated: 2026-12-02
---
# Vite::useCspNonce()

## Bản chất

`Vite::useCspNonce()` là API được tách riêng từ bài **Security response headers và Content Security Policy trong Laravel**. Context nguồn: **CSP: bắt đầu ở Report-Only / Tích hợp nonce với Laravel Vite**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Facades\Vite;
Vite::useCspNonce();
$nonce = Vite::cspNonce();
// Output: Laravel thiết lập nonce cho request hiện tại; dùng cùng nonce khi tạo CSP header.
```

**Bản chất.** `useCspNonce()` thiết lập/đảm bảo nonce cho request render hiện tại; nonce phải khớp CSP header và không được cache giữa request.

**Khi dùng.** Gọi trước khi render view hoặc `@vite` để nonce được tạo trong đúng request lifecycle; sau đó dùng `cspNonce()` để đưa cùng giá trị vào CSP header/inline asset.

> [!NOTE]
> Assert nonce trong `script nonce="..."` trùng chính xác nonce trong CSP header của cùng response. Gọi `useCspNonce()` trước view render và không cache HTML giữa request; nonce hợp lệ nhưng khác request vẫn khiến browser chặn script.

## Khi dùng

Gọi trước khi render view hoặc `@vite` để nonce được tạo trong đúng request lifecycle; sau đó dùng `cspNonce()` để đưa cùng giá trị vào CSP header/inline asset.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Content-Security-Policy](./catalog-02-http-security-security-headers-and-csp-content-security-policy)
- [Vite::cspNonce()](./catalog-02-http-security-security-headers-and-csp-vite-cspnonce)
- [Strict-Transport-Security](./catalog-02-http-security-security-headers-and-csp-strict-transport-security)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/security-headers-and-csp.md`.
- Bài nguồn: **Security response headers và Content Security Policy trong Laravel**; context: **CSP: bắt đầu ở Report-Only / Tích hợp nonce với Laravel Vite**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
