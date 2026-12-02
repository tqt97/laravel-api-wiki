---
id: catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-redirect
title: redirect()
summary: "Tra cứu redirect(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP State
language: PHP
source: Laravel Framework 13.x / api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-state-and-responses, redirect]
related: [catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download, catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload]
updated: 2026-12-02
---
# redirect()

## Bản chất

`redirect()` là API được tách riêng từ bài **Response, streaming và conditional requests**. Context nguồn: **Bảng tổng quan API / Representation và download**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return redirect()->route('orders.show', ['order' => $order]);
// Output: response redirect, thường 302, với Location tới URL canonical của named route.
```

**Bản chất.** `redirect()` tạo navigation response; client quyết định có follow `Location` hay không. Nó khác JSON response ở việc business payload nằm ở request kế tiếp.

**Khi dùng.** Dùng browser flow sau POST/PRG hoặc khi muốn canonical navigation. API client cần JSON nên không nên phụ thuộc redirect follow mặc định.

> [!WARNING]
> Không redirect thẳng tới URL user-controlled nếu chưa allowlist host/scheme. Test status, Location và behavior khi client tắt follow redirect để tránh open redirect/flow sai.

## Khi dùng

Dùng browser flow sau POST/PRG hoặc khi muốn canonical navigation. API client cần JSON nên không nên phụ thuộc redirect follow mặc định.

## Khi không dùng

Test status, Location và behavior khi client tắt follow redirect để tránh open redirect/flow sai.

## API liên quan

- [response()->json()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-json)
- [response()->download()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-download)
- [response()->streamDownload()](./catalog-11-http-state-and-responses-responses-streaming-and-conditional-requests-response-streamdownload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/11-http-state-and-responses/responses-streaming-and-conditional-requests.md`.
- Bài nguồn: **Response, streaming và conditional requests**; context: **Bảng tổng quan API / Representation và download**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
