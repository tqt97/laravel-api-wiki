---
id: catalog-03-queues-events-queues-and-cache-ratelimited-limiter
title: RateLimited($limiter)
summary: "Tra cứu RateLimited($limiter): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, ratelimited-limiter]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# RateLimited($limiter)

## Bản chất

`RateLimited($limiter)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function middleware(): array
{
    return [new RateLimited('provider-api')];
}
// Output: job vượt quota được release/delay theo limiter, không chạy handle ngay.
```

**Bản chất.** `RateLimited` áp quota đã đăng ký bằng `RateLimiter::for()`; release có thể tiêu attempt tùy queue semantics và quota key phải ổn định giữa worker.

**Khi dùng.** Dùng để bảo vệ API/provider quota, không thay timeout/circuit breaker. Chọn key theo provider/tenant và quy định rõ behavior khi limiter store lỗi.

> [!NOTE]
> Khi quota đầy, middleware có thể release job trước `handle()` và attempt/retry budget vẫn bị ảnh hưởng tùy queue semantics. Đặt `tries`/deadline đủ rộng cho thời gian chờ quota, và có fallback khi limiter store unavailable.

## Khi dùng

Dùng để bảo vệ API/provider quota, không thay timeout/circuit breaker. Chọn key theo provider/tenant và quy định rõ behavior khi limiter store lỗi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
