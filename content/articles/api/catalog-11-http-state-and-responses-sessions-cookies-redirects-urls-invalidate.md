---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-invalidate
title: invalidate()
summary: "Tra cứu invalidate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, invalidate]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# invalidate()

## Bản chất

`invalidate()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Bảng tổng quan API / Session lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$request->session()->invalidate();
// Output: session hiện tại bị kết thúc, data bị xóa và lifecycle mới được khởi tạo theo framework.
```

**Bản chất.** `invalidate()` kết thúc session state hiện tại, khác `regenerate()` chỉ đổi ID và giữ data.

**Khi dùng.** Dùng khi logout hoặc cần xóa toàn bộ server-side session state.

> [!WARNING]
> Logout còn có thể cần regenerate CSRF token, quên remember cookie và revoke token/session ở hệ thống khác. Xóa một key không tương đương invalidate.

## Khi dùng

Dùng khi logout hoặc cần xóa toàn bộ server-side session state.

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
