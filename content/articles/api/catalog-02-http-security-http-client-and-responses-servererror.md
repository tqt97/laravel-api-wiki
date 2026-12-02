---
id: catalog-02-http-security-http-client-and-responses-servererror
title: serverError()
summary: "Tra cứu serverError(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, servererror]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# serverError()

## Bản chất

`serverError()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$isServerError = $response->serverError();
// Output: true cho status 5xx; retry phải chịu deadline và idempotency.
```

**Bản chất.** `serverError()` nhận diện 5xx từ upstream; nó không tự retry, không bao gồm timeout/connection exception và không chứng minh mutation chưa được provider nhận.

**Khi dùng.** Dùng làm tín hiệu retry/circuit breaker cho operation idempotent; log status/latency chứ không log raw credential.

> [!NOTE]
> Dùng 5xx làm một tín hiệu cho retry/circuit breaker cùng deadline, nhưng với POST cần idempotency key/reconciliation. Test provider trả 500 sau khi đã ghi nhận side effect.

## Khi dùng

Dùng làm tín hiệu retry/circuit breaker cho operation idempotent; log status/latency chứ không log raw credential.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
