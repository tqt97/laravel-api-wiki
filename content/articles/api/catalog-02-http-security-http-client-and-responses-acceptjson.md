---
id: catalog-02-http-security-http-client-and-responses-acceptjson
title: acceptJson()
summary: "Tra cứu acceptJson(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, acceptjson]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-asjson]
updated: 2026-12-02
---
# acceptJson()

## Bản chất

`acceptJson()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::acceptJson()->get($endpoint);
// Output: request gửi Accept: application/json; request body không bị đổi.
```

**Bản chất.** `acceptJson()` chỉ đặt `Accept: application/json`; nó không serialize request body và không ép response hợp lệ là JSON.

**Khi dùng.** Dùng khi provider có content negotiation rõ; vẫn kiểm tra status/content-type trước khi gọi `json()`.

> [!NOTE]
> Test provider trả JSON, HTML lỗi và `Content-Type` sai để bảo đảm caller không gọi `json()` mù quáng. `acceptJson()` chỉ đặt `Accept`; muốn encode request body JSON phải dùng `asJson()` và vẫn cần validate response schema.

## Khi dùng

Dùng khi provider có content negotiation rõ; vẫn kiểm tra status/content-type trước khi gọi `json()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [asJson()](./catalog-02-http-security-http-client-and-responses-asjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
