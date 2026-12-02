---
id: catalog-02-http-security-http-client-and-responses-response-streamjson-data
title: response()->streamJson($data)
summary: "Tra cứu response()->streamJson($data): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-streamjson-data]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->streamJson($data)

## Bản chất

`response()->streamJson($data)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->streamJson([
    'orders' => Order::cursor(),
]);
// Output: danh sách được serialize theo stream cho client incremental đọc.
```

**Bản chất.** `streamJson()` serialize dữ liệu theo stream; client phải hỗ trợ incremental response và server không rollback được partial output.

**Khi dùng.** Dùng cho danh sách lớn hoặc tiến trình dài; document format, timeout và behavior khi consumer disconnect.

> [!NOTE]
> Khi client disconnect giữa stream, server không thể sửa các bytes đã gửi và client không biết item cuối đã commit hay chưa. Nếu cần resume từng item, thiết kế cursor/idempotency hoặc NDJSON/event protocol; đừng coi `streamJson()` là durable queue.

## Khi dùng

Dùng cho danh sách lớn hoặc tiến trình dài; document format, timeout và behavior khi consumer disconnect.

## Khi không dùng

Nếu cần resume từng item, thiết kế cursor/idempotency hoặc NDJSON/event protocol; đừng coi `streamJson()` là durable queue.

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
