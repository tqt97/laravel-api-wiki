---
id: catalog-02-http-security-http-client-and-responses-withtoken-token
title: withToken($token)
summary: "Tra cứu withToken($token): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withtoken-token]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withToken($token)

## Bản chất

`withToken($token)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withToken($token)->get($endpoint);
// Output: Bearer token nằm trong Authorization header, không nằm trên query string.
```

**Bản chất.** `withToken()` gắn bearer token vào request header; nó không refresh token, kiểm tra audience hay redact token trong log.

**Khi dùng.** Dùng cho integration bearer auth; quản lý expiry/rotation ở credential layer và không đưa token vào query string.

> [!NOTE]
> Token phải được cấp ở outbound adapter boundary và bị redact trước mọi log/trace. Tạo test capture cho request để xác nhận `Authorization` không xuất hiện trong log, exception message hoặc retry metadata; thử cả timeout và HTTP 4xx/5xx vì các nhánh lỗi thường được ghi lại khác nhau.

## Khi dùng

Dùng cho integration bearer auth; quản lý expiry/rotation ở credential layer và không đưa token vào query string.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
