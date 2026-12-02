---
id: catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors
title: HandleCors
summary: "Tra cứu HandleCors: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, handlecors]
related: [catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery, catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi, catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent]
updated: 2026-12-02
---
# HandleCors

## Bản chất

`HandleCors` là API được tách riêng từ bài **CSRF, CORS và ranh giới bảo mật trên trình duyệt**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
'supports_credentials' => true,
// Output: browser chỉ đọc được response khi Origin nằm trong allowlist và credential policy khớp.
```

**Bản chất.** `HandleCors` xử lý preflight/response headers để browser quyết định có cho JavaScript đọc response cross-origin; nó không chặn server-to-server request.

**Khi dùng.** Dùng khi frontend khác origin cần đọc API; khai báo origin cụ thể khi gửi cookie và không dùng `*` với credentials.


> [!IMPORTANT]
> Test cả preflight `OPTIONS` và actual request với origin được allow, origin lạ, credentials và header/method không nằm allowlist. CORS chỉ quyết định browser có đọc response; endpoint vẫn phải tự authenticate/authorize vì curl và server-to-server không bị CORS chặn.

## Khi dùng

Dùng khi frontend khác origin cần đọc API; khai báo origin cụ thể khi gửi cookie và không dùng `*` với credentials.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [preventRequestForgery](./catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery)
- [statefulApi](./catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi)
- [Webhook::constructEvent](./catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md`.
- Bài nguồn: **CSRF, CORS và ranh giới bảo mật trên trình duyệt**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
