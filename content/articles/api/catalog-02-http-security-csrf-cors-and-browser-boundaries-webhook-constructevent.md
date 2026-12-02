---
id: catalog-02-http-security-csrf-cors-and-browser-boundaries-webhook-constructevent
title: Webhook::constructEvent
summary: "Tra cứu Webhook::constructEvent: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, webhook-constructevent]
related: [catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery, catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors, catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi]
updated: 2026-12-02
---
# Webhook::constructEvent

## Bản chất

`Webhook::constructEvent` là API được tách riêng từ bài **CSRF, CORS và ranh giới bảo mật trên trình duyệt**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$event = Webhook::constructEvent($request->getContent(), $signature, $secret);
// Output: chữ ký sai ném lỗi trước khi event được tin cậy; bytes phải là raw body chưa parse.
```

**Bản chất.** `Webhook::constructEvent()` xác minh signature trên raw request bytes rồi tạo event object; dedupe, inbox persistence và dispatch vẫn là trách nhiệm của application.

**Khi dùng.** Dùng ngay đầu webhook handler trước JSON parsing hoặc business side effect; trả lỗi chung cho signature sai và lưu event ID để chống replay/double processing.


> [!IMPORTANT]
> Verify bằng `$request->getContent()` trước khi parse JSON; thêm test đổi whitespace, key order, Unicode encoding và newline để bảo đảm mọi byte thay đổi đều làm signature fail. Sau khi verify mới decode và dedupe event.

## Khi dùng

Dùng ngay đầu webhook handler trước JSON parsing hoặc business side effect; trả lỗi chung cho signature sai và lưu event ID để chống replay/double processing.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [preventRequestForgery](./catalog-02-http-security-csrf-cors-and-browser-boundaries-preventrequestforgery)
- [HandleCors](./catalog-02-http-security-csrf-cors-and-browser-boundaries-handlecors)
- [statefulApi](./catalog-02-http-security-csrf-cors-and-browser-boundaries-statefulapi)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/csrf-cors-and-browser-boundaries.md`.
- Bài nguồn: **CSRF, CORS và ranh giới bảo mật trên trình duyệt**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
