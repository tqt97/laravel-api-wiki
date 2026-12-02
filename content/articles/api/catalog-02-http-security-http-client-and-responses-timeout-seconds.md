---
id: catalog-02-http-security-http-client-and-responses-timeout-seconds
title: timeout($seconds)
summary: "Tra cứu timeout($seconds): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, timeout-seconds]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# timeout($seconds)

## Bản chất

`timeout($seconds)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::timeout(3)->get($endpoint);
// Output: request fail khi vượt tổng thời gian 3 giây; side effect provider vẫn cần reconciliation.
```

**Bản chất.** `timeout($seconds)` đặt tổng budget chờ outbound response; timeout không chứng minh provider chưa nhận side effect và không tự tạo retry policy.

**Khi dùng.** Dùng để đặt tổng latency budget; quyết định fallback rõ khi vượt budget.

> [!NOTE]
> Khi timeout xảy ra, phân biệt `ConnectionException` trước khi kết nối với timeout sau khi provider có thể đã nhận request. Test tổng deadline nhỏ hơn deadline của job/controller và kiểm tra reconciliation hoặc idempotency key; `timeout()` chỉ dừng chờ ở caller, không hủy side effect đã chạy bên provider.

## Khi dùng

Dùng để đặt tổng latency budget; quyết định fallback rõ khi vượt budget.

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
