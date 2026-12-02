---
id: catalog-02-http-security-http-client-and-responses-withoptions-options
title: withOptions($options)
summary: "Tra cứu withOptions($options): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withoptions-options]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withOptions($options)

## Bản chất

`withOptions($options)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withOptions([
    'allow_redirects' => false,
    'http_errors' => false,
])->get($trustedEndpoint);
// Output: Guzzle nhận transport options do server cấu hình; redirect ngoài policy không tự được follow.
```

**Bản chất.** `withOptions()` truyền option xuống Guzzle cho một `PendingRequest`; nó mở rộng khả năng transport nhưng cũng kéo contract của adapter về implementation cụ thể. Option không tự validate host, scheme, proxy hoặc redirect target.

**Khi dùng.** Dùng cho option cần thiết của integration như redirect policy hoặc TLS/proxy setting đã được cấu hình server-side. Không nhận nguyên mảng option từ request client và không dùng nó để thay authorization/SSRF allowlist.

> [!NOTE]
> Test redirect chain, option xung đột với middleware và behavior khi provider trả 4xx/5xx. Một `allow_redirects` đúng ở request đầu vẫn không chứng minh hop tiếp theo an toàn nếu policy không kiểm tra lại host/scheme/IP.

## Khi dùng

Dùng cho option cần thiết của integration như redirect policy hoặc TLS/proxy setting đã được cấu hình server-side. Không nhận nguyên mảng option từ request client và không dùng nó để thay authorization/SSRF allowlist.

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
