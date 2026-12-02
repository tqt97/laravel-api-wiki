---
id: catalog-02-http-security-http-client-and-responses-retry
title: retry()
summary: "Tra cứu retry(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, retry]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# retry()

## Bản chất

`retry()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Middleware policy theo phạm vi / Retry có ý nghĩa nghiệp vụ**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::retry(
    times: 3,
    sleepMilliseconds: 100,
    when: fn ($exception, $request) => $exception instanceof \Illuminate\Http\Client\ConnectionException,
)->post($endpoint, $payload);
// Output: tối đa 3 attempts cho lỗi connection; không retry 4xx và operation vẫn cần idempotency.
```

**Bản chất.** `retry()` bao quanh transport call bằng policy số lần/backoff/điều kiện; nó có thể retry cả exception connection hoặc response status tùy callback. Nó không biết mutation đã được provider nhận hay chưa.

**Khi dùng.** Dùng cho lỗi transient với tổng deadline rõ, backoff/jitter và idempotency key ổn định qua mọi attempt. Không retry validation/auth hoặc POST side effect chưa có reconciliation.

> [!WARNING]
> Timeout sau khi provider đã commit tạo kết quả mơ hồ. Test attempt count, `Retry-After`, deadline cạn và duplicate side effect; không coi `retry()` là guarantee delivery.

## Khi dùng

Dùng cho lỗi transient với tổng deadline rõ, backoff/jitter và idempotency key ổn định qua mọi attempt. Không retry validation/auth hoặc POST side effect chưa có reconciliation.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Middleware policy theo phạm vi / Retry có ý nghĩa nghiệp vụ**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
