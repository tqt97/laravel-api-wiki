---
id: catalog-02-http-security-http-client-and-responses-withheaders-headers
title: withHeaders($headers)
summary: "Tra cứu withHeaders($headers): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withheaders-headers]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withHeaders($headers)

## Bản chất

`withHeaders($headers)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withHeaders(['Idempotency-Key' => $operationId])->post($endpoint, $payload);
// Output: custom header được gửi cùng request; token/log policy vẫn do caller kiểm soát.
```

**Bản chất.** `withHeaders($headers)` hợp nhất header vào outbound request; nó không mã hóa, refresh hoặc tự redact secret. Header do client gửi không được copy nguyên trạng.

**Khi dùng.** Dùng cho correlation ID, idempotency key hoặc content negotiation do application kiểm soát.

> [!NOTE]
> Assert header cuối cùng sau khi middleware và retry đã chạy: header trùng tên có thể bị replace, còn header nhạy cảm có thể bị chuyển sang provider ngoài ý muốn. Không copy toàn bộ `$request->headers` vào outbound call; chỉ allowlist correlation ID, idempotency key và content-negotiation header do application sinh.

## Khi dùng

Dùng cho correlation ID, idempotency key hoặc content negotiation do application kiểm soát.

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
