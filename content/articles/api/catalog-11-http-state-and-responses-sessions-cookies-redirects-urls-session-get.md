---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get
title: session()->get()
summary: "Tra cứu session()->get(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, session-get]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-reflash]
updated: 2026-12-02
---
# session()->get()

## Bản chất

`session()->get()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Bảng tổng quan API / Session lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$request->session()->put('checkout_id', $checkoutId);
$stored = $request->session()->get('checkout_id');
// Output: stored = checkout ID trong session hiện tại; persistence phụ thuộc session driver/save lifecycle.
```

**Bản chất.** `put()` ghi server-side session state; `get()` đọc state với optional default. Session được persist theo driver và request lifecycle, không phải database transaction tự động.

**Khi dùng.** Dùng cho state nhỏ cần đi qua request như wizard/flash metadata; không lưu object lớn, secret không cần thiết hoặc state cần consistency transaction mạnh.

> [!WARNING]
> Concurrent requests có thể ghi đè session tùy driver/locking. Test serialization, session size, concurrent update và behavior khi driver unavailable.

## Khi dùng

Dùng cho state nhỏ cần đi qua request như wizard/flash metadata; không lưu object lớn, secret không cần thiết hoặc state cần consistency transaction mạnh.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)
- [reflash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-reflash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Bảng tổng quan API / Session lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
