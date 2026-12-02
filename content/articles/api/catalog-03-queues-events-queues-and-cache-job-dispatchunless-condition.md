---
id: catalog-03-queues-events-queues-and-cache-job-dispatchunless-condition
title: Job::dispatchUnless($condition, ...)
summary: "Tra cứu Job::dispatchUnless($condition, ...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, job-dispatchunless-condition]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Job::dispatchUnless($condition, ...)

## Bản chất

`Job::dispatchUnless($condition, ...)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
ProcessInvoice::dispatchUnless(
    $invoice->isAlreadyProcessed(),
    $invoice->id,
);
// Output: job chỉ được enqueue khi invoice chưa xử lý; condition true thì không tạo dispatch.
```

**Bản chất.** `dispatchUnless()` là nhánh phủ định của `dispatchIf()`: nó dispatch khi condition là `false`. API chỉ điều khiển việc tạo job, không ghi lại lý do bị bỏ qua và không thay thế authorization hoặc idempotency.

**Khi dùng.** Dùng khi điều kiện nghiệp vụ đã có tên rõ như `isAlreadyProcessed()` hoặc `hasFreshProjection()`. Khi điều kiện cần nhiều bước hoặc có side effect, đưa quyết định vào service để dễ audit và test hơn.

> [!NOTE]
> Đừng dùng `dispatchUnless()` như hàng rào chống duplicate duy nhất: hai request có thể cùng đọc trạng thái “chưa xử lý” rồi cùng enqueue. Dùng unique constraint, unique job hoặc idempotency key ở consumer.

## Khi dùng

Dùng khi điều kiện nghiệp vụ đã có tên rõ như `isAlreadyProcessed()` hoặc `hasFreshProjection()`. Khi điều kiện cần nhiều bước hoặc có side effect, đưa quyết định vào service để dễ audit và test hơn.

## Khi không dùng

> [!NOTE] > Đừng dùng `dispatchUnless()` như hàng rào chống duplicate duy nhất: hai request có thể cùng đọc trạng thái “chưa xử lý” rồi cùng enqueue.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Bảng tổng quan API / Dispatch API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
