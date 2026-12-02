---
id: catalog-03-queues-events-queues-and-cache-queue-route-job-class-connection-queue
title: Queue::route(Job::class, connection: ..., queue: ...)
summary: "Tra cứu Queue::route(Job::class, connection: ..., queue: ...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-route-job-class-connection-queue]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Queue::route(Job::class, connection: ..., queue: ...)

## Bản chất

`Queue::route(Job::class, connection: ..., queue: ...)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Event sau commit / API mở rộng trong phiên bản hiện hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Queue::route(GenerateInvoicePdf::class, connection: 'redis', queue: 'invoices');
GenerateInvoicePdf::dispatch($invoiceId);
// Output: dispatch của class này mặc định đi qua redis/invoices nếu không bị override.
```

**Bản chất.** `Queue::route()` đặt routing mặc định theo job class; dispatch call hoặc job chain vẫn có thể override connection/queue.

**Khi dùng.** Dùng để tập trung routing policy thay vì lặp `onQueue()` ở mọi caller. Đây là config boundary, không nhận routing name tùy ý từ request.

> [!NOTE]
> Khi kiểm tra, dispatch không override dùng route mặc định của class, còn `onConnection()`/`onQueue()` thắng route mặc định cho lần dispatch đó. Kiểm tra worker thực tế đang lắng nghe đúng connection/queue; routing đúng không chứng minh job đã xử lý.

## Khi dùng

Dùng để tập trung routing policy thay vì lặp `onQueue()` ở mọi caller. Đây là config boundary, không nhận routing name tùy ý từ request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Event sau commit / API mở rộng trong phiên bản hiện hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
