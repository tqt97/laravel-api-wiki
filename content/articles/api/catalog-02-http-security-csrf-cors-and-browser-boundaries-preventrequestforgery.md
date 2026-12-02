---
id: catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery
title: preventRequestForgery
summary: "Tra cứu preventRequestForgery: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, preventrequestforgery]
related: [catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors, catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi, catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent]
updated: 2026-12-02
---
# preventRequestForgery

## Bản chất

`preventRequestForgery` là API được tách riêng từ bài **CSRF, CORS và ranh giới bảo mật trên trình duyệt**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$middleware->preventRequestForgery(allowSameSite: true);
// Output: browser state-changing request vẫn cần CSRF proof; same-site exception chỉ áp dụng theo cấu hình.
```

**Bản chất.** `preventRequestForgery()` đăng ký CSRF validation cho request state-changing; `allowSameSite` chỉ điều chỉnh trusted origin/cookie boundary, không tắt authorization.

**Khi dùng.** Dùng ở bootstrap cho web routes dùng session cookie; không áp dụng nó như cơ chế bảo vệ webhook hoặc bearer API.


> [!IMPORTANT]
> Test cùng một mutation với token đúng, thiếu, sai và token thuộc session khác; chỉ case đúng mới qua CSRF middleware. Sau đó vẫn phải test policy/tenant vì CSRF proof chỉ chứng minh request đến từ browser session tương ứng, không chứng minh actor được sửa resource.

## Khi dùng

Dùng ở bootstrap cho web routes dùng session cookie; không áp dụng nó như cơ chế bảo vệ webhook hoặc bearer API.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [HandleCors](./catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors)
- [statefulApi](./catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi)
- [Webhook::constructEvent](./catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md`.
- Bài nguồn: **CSRF, CORS và ranh giới bảo mật trên trình duyệt**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
