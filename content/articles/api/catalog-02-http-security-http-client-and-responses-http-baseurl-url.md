---
id: catalog-02-http-security-http-client-and-responses-http-baseurl-url
title: Http::baseUrl($url)
summary: "Tra cứu Http::baseUrl($url): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-baseurl-url]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-acceptjson, catalog-02-http-security-http-client-and-responses-asjson]
updated: 2026-12-02
---
# Http::baseUrl($url)

## Bản chất

`Http::baseUrl($url)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Support\Facades\Http;

$billing = Http::baseUrl('https://billing.example.test');
$response = $billing->get('/invoices/42');
// Output: relative URI được resolve dưới billing base URL.
```

**Bản chất.** `baseUrl()` tạo default URL cho PendingRequest; nó không validate endpoint, DNS, TLS hay provider contract.

**Khi dùng.** Dùng cho integration có host ổn định; không nối URL từ input user và không dùng base URL để bỏ qua outbound allowlist.


> [!NOTE]
> Test cả base URL có/không có trailing slash và path absolute/relative vì cách join có thể đổi endpoint cuối. Ở môi trường thật, xác minh DNS/TLS/proxy và allowlist host; `baseUrl()` không kiểm tra provider route.

## Khi dùng

Dùng cho integration có host ổn định; không nối URL từ input user và không dùng base URL để bỏ qua outbound allowlist.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)
- [asJson()](./catalog-02-http-security-http-client-and-responses-asjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
