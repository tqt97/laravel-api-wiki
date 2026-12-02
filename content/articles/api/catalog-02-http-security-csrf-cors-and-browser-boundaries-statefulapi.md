---
id: catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi
title: statefulApi
summary: "Tra cứu statefulApi: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, statefulapi]
related: [catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery, catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors, catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent]
updated: 2026-12-02
---
# statefulApi

## Bản chất

`statefulApi` là API được tách riêng từ bài **CSRF, CORS và ranh giới bảo mật trên trình duyệt**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$middleware->statefulApi();
// Output: Sanctum nhận diện request SPA theo stateful domains để dùng session cookie.
```

**Bản chất.** `statefulApi()` cho Sanctum nhận diện first-party SPA request và áp dụng stateful cookie flow; nó không biến mọi request bearer thành session request.

**Khi dùng.** Dùng cho SPA cùng hệ thống khi domain được cấu hình tin cậy; kiểm tra CSRF, cookie domain, SameSite và trusted stateful domains cùng nhau.

> [!IMPORTANT]
> Gửi cùng request từ domain/port có trong và ngoài `stateful` allowlist để phân biệt hai flow: domain đúng phải giữ session cookie và CSRF contract, domain sai không được âm thầm được coi là first-party. Kiểm tra `Origin`, `Cookie`, `X-XSRF-TOKEN` và response 401/419; không sửa bằng cách mở wildcard hoặc chuyển sang bearer token tự chế.

## Khi dùng

Dùng cho SPA cùng hệ thống khi domain được cấu hình tin cậy; kiểm tra CSRF, cookie domain, SameSite và trusted stateful domains cùng nhau.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [preventRequestForgery](./catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery)
- [HandleCors](./catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors)
- [Webhook::constructEvent](./catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md`.
- Bài nguồn: **CSRF, CORS và ranh giới bảo mật trên trình duyệt**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
