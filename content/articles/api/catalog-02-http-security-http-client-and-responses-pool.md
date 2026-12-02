---
id: catalog-02-http-security-http-client-and-responses-pool
title: pool()
summary: "Tra cứu pool(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, pool]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# pool()

## Bản chất

`pool()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Đọc `Illuminate\Http\Client\Response` / Pooled/concurrent requests**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Http\Client\Pool;
use Illuminate\Support\Facades\Http;

$responses = Http::pool(fn (Pool $pool) => [
    $pool->as('profile')->timeout(3)->get($profileUrl),
    $pool->as('limits')->timeout(3)->get($limitsUrl),
], concurrency: 2);
// Output: responses được trả theo key profile/limits; một dependency lỗi không rollback dependency còn lại.
```

**Bản chất.** `pool()` khởi chạy các request độc lập đồng thời và trả kết quả theo key/index; nó không tạo all-or-nothing transaction, không tự retry và không tự áp fallback.

**Khi dùng.** Dùng khi fan-out giảm latency đáng giá và các dependency độc lập. Đặt concurrency/deadline theo quota, xử lý `Response` lẫn `ConnectionException`, rồi chọn fail-fast/degraded response ở service.

> [!WARNING]
> Pool có thể tạo burst vượt quota và partial success. Test một dependency timeout, một dependency 500, thứ tự hoàn thành khác nhau và client disconnect; side effect bắt buộc không nên chỉ dựa vào pool.

Mỗi phần tử có thể là `Response` hoặc `ConnectionException`. Pooled calls không tự có all-or-nothing semantics; nếu một dependency fail, quyết định fallback/degrade theo use case. Không dùng concurrency vô hạn hoặc pool size không phù hợp quota.

## Khi dùng

Dùng khi fan-out giảm latency đáng giá và các dependency độc lập. Đặt concurrency/deadline theo quota, xử lý `Response` lẫn `ConnectionException`, rồi chọn fail-fast/degraded response ở service.

## Khi không dùng

Test một dependency timeout, một dependency 500, thứ tự hoàn thành khác nhau và client disconnect; side effect bắt buộc không nên chỉ dựa vào pool. Không dùng concurrency vô hạn hoặc pool size không phù hợp quota.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Đọc `Illuminate\Http\Client\Response` / Pooled/concurrent requests**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
