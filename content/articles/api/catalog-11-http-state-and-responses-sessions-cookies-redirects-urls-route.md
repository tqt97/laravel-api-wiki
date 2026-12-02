---
id: catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-route
title: route()
summary: "Tra cứu route(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, route]
related: [catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put, catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash]
updated: 2026-12-02
---
# route()

## Bản chất

`route()` là API được tách riêng từ bài **Sessions, cookies, redirects và URLs**. Context nguồn: **Cookie contract / Redirect và URL generation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$absolute = url('/orders/'.$order->id);
$named = route('orders.show', ['order' => $order]);
// Output: hai giá trị là URL string; route() dùng named-route parameter contract, không tạo response.
```

**Bản chất.** `url()` dựng URL từ path; `route()` serialize parameter theo named route và binding key. Cả hai không sign, authorize hay kiểm tra user có quyền xem resource.

**Khi dùng.** Dùng `route()` cho URL nội bộ có route contract; dùng `url()` khi path thực sự là input cố định/known.

> [!WARNING]
> Proxy scheme/host sai có thể sinh URL nội bộ hoặc `http`. Cấu hình trusted proxy/app URL và test parameter thiếu, binding key, host/scheme production.

## Khi dùng

Dùng `route()` cho URL nội bộ có route contract; dùng `url()` khi path thực sự là input cố định/known.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [session()->get()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-session-get)
- [put()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-put)
- [flash()](./catalog-11-http-state-and-responses-sessions-cookies-redirects-urls-flash)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/sessions-cookies-redirects-urls.md`.
- Bài nguồn: **Sessions, cookies, redirects và URLs**; context: **Cookie contract / Redirect và URL generation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
