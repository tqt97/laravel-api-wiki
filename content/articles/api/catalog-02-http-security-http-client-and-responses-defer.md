---
id: catalog-02-http-security-http-client-and-responses-defer
title: defer()
summary: "Tra cứu defer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, defer]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# defer()

## Bản chất

`defer()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response sequence để mô phỏng retry / Deferred outbound call**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::batch(fn (\Illuminate\Http\Client\Batch $batch) => [
    $batch->post($auditEndpoint, $event),
])->then(fn (\Illuminate\Http\Client\Batch $batch, array $results): array => $results)
  ->defer();
// Output: batch được xếp chạy sau response hiện tại; không có durability như queue/outbox.
```

**Bản chất.** `defer()` xếp callback outbound sau khi response hiện tại kết thúc trong cùng process; nó không có retry, durable storage, lease hay recovery như queue/outbox.

**Khi dùng.** Dùng cho telemetry hoặc audit best-effort ngắn, nơi mất call vẫn chấp nhận được. Side effect bắt buộc, payment, email hoặc đồng bộ trạng thái phải được ghi outbox/queue trước rồi xử lý với retry và reconciliation.

> [!WARNING]
> Deploy, process crash hoặc timeout có thể làm deferred call chưa chạy. Không dùng `defer()` để tạo guarantee “đã gửi” trong response success.

`defer()` phù hợp best-effort call ngắn. Deploy, crash hoặc process termination có thể làm call chưa chạy; side effect bắt buộc phải đi qua queue/outbox có retry và recovery.

## Khi dùng

Dùng cho telemetry hoặc audit best-effort ngắn, nơi mất call vẫn chấp nhận được. Side effect bắt buộc, payment, email hoặc đồng bộ trạng thái phải được ghi outbox/queue trước rồi xử lý với retry và reconciliation.

## Khi không dùng

Không dùng `defer()` để tạo guarantee “đã gửi” trong response success.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Response sequence để mô phỏng retry / Deferred outbound call**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
