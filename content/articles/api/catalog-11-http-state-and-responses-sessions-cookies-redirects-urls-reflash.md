---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-reflash
title: reflash()
summary: "Tra cứu reflash(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, reflash]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# reflash()

## Bản chất

`reflash()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Bảng tổng quan API / Session lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$request->session()->flash('status', 'Đã lưu');
$request->session()->reflash();
// Output: status được đánh dấu tồn tại cho request kế tiếp; reflash kéo dài flash data thêm một request.
```

**Bản chất.** `flash()` ghi temporary data cho request sau; `reflash()` gia hạn toàn bộ flash data hiện có. Chúng không phải persistent session state.

**Khi dùng.** Dùng cho status message/validation notice sau redirect.

> [!NOTE]
> Không dùng flash cho token, permission hoặc dữ liệu cần tồn tại qua nhiều request. Test request count: flash biến mất nếu không reflash đúng lifecycle.

## Khi dùng

Dùng cho status message/validation notice sau redirect.

## Khi không dùng

> [!NOTE] > Không dùng flash cho token, permission hoặc dữ liệu cần tồn tại qua nhiều request.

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
