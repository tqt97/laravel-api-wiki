---
id: catalog-02-http-security-http-client-and-responses-asjson
title: asJson()
summary: "Tra cứu asJson(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, asjson]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# asJson()

## Bản chất

`asJson()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::asJson()->post($endpoint, ['amount' => 500]);
// Output: payload được encode JSON và Content-Type là application/json.
```

**Bản chất.** `asJson()` định dạng request body; nó không biến 4xx/5xx thành exception và không đảm bảo schema response.

**Khi dùng.** Dùng cho provider nhận JSON; không dùng khi endpoint yêu cầu multipart/form-data hoặc stream upload.

> [!NOTE]
> Snapshot payload cho null, backed enum, timezone/date và numeric precision; cùng một PHP value có thể tạo JSON khác contract provider mong đợi. Assert cả `Content-Type` và body bytes/shape ở fake hoặc sandbox, không chỉ assert request đã được gửi.

## Khi dùng

Dùng cho provider nhận JSON; không dùng khi endpoint yêu cầu multipart/form-data hoặc stream upload.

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
