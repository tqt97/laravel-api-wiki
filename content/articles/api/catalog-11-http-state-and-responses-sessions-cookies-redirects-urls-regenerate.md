---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-regenerate
title: regenerate()
summary: "Tra cứu regenerate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, regenerate]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# regenerate()

## Bản chất

`regenerate()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Bảng tổng quan API / Session lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$request->session()->regenerate();
// Output: session ID mới được phát hành; session data hiện tại vẫn được giữ.
```

**Bản chất.** `regenerate()` đổi session identifier mà không chủ ý xóa data, thường dùng khi principal/authentication thay đổi.

**Khi dùng.** Gọi sau login/privilege elevation để giảm session fixation risk; giữ data cần thiết sau rotate.

> [!IMPORTANT]
> Assert session ID cũ không còn được chấp nhận và data hợp lệ vẫn tồn tại. Rotate ID không thay authorization hoặc revoke mọi credential khác.

## Khi dùng

Gọi sau login/privilege elevation để giảm session fixation risk; giữ data cần thiết sau rotate.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [session()->get()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get)
- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Bảng tổng quan API / Session lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
