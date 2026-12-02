---
id: catalog-02-http-security-http-client-and-responses-response-nocontent
title: response()->noContent()
summary: "Tra cứu response()->noContent(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-nocontent]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->noContent()

## Bản chất

`response()->noContent()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->noContent();
// Output: HTTP 204 không có response body.
```

**Bản chất.** `noContent()` tạo HTTP 204 và loại body theo semantics của HttpFoundation; client không nên cố parse JSON hoặc suy ra resource representation từ response này.

**Khi dùng.** Dùng cho DELETE hoặc mutation không trả representation; thống nhất với client rằng không gọi JSON parser bắt buộc.

> [!NOTE]
> Test client xử lý 204 với body parser, cache và retry. Nếu cần trả warning, version hoặc resource mới, dùng 200/202 với envelope rõ thay vì nhét body vào 204.

## Khi dùng

Dùng cho DELETE hoặc mutation không trả representation; thống nhất với client rằng không gọi JSON parser bắt buộc.

## Khi không dùng

``` **Bản chất.** `noContent()` tạo HTTP 204 và loại body theo semantics của HttpFoundation; client không nên cố parse JSON hoặc suy ra resource representation từ response này.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Response trả cho client / API cards cho response contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
