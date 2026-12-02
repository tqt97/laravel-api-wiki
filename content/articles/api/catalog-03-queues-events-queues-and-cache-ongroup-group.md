---
id: catalog-03-queues-events-queues-and-cache-ongroup-group
title: ->onGroup($group)
summary: "Tra cứu ->onGroup($group): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, ongroup-group]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ->onGroup($group)

## Bản chất

`->onGroup($group)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Worker lifecycle, backlog và failure recovery / SQS payload overflow và FIFO group**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
SendInvoiceEmail::dispatch($invoiceId)
    ->onConnection('sqs-fifo')
    ->onGroup('customer:'.$customerId);
// Output: message cùng customer giữ thứ tự trong một FIFO group; group khác có thể chạy song song.
```

**Bản chất.** `onGroup()` gán message vào FIFO message group của SQS. Ordering được bảo vệ trong cùng group, còn throughput bị giới hạn nếu quá nhiều message dồn vào một group nóng.

**Khi dùng.** Chọn group theo aggregate thực sự cần thứ tự như customer hoặc order. Nếu các customer độc lập, dùng group khác nhau để giữ concurrency; nếu không cần ordering, queue thường sẽ đơn giản hơn FIFO.

> [!WARNING]
> FIFO ordering không tạo exactly-once cho side effect consumer. SQS deduplication chỉ giới hạn duplicate trong cửa sổ broker; handler vẫn phải idempotent và xử lý visibility timeout/retry.

## Khi dùng

Chọn group theo aggregate thực sự cần thứ tự như customer hoặc order. Nếu các customer độc lập, dùng group khác nhau để giữ concurrency; nếu không cần ordering, queue thường sẽ đơn giản hơn FIFO.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Worker lifecycle, backlog và failure recovery / SQS payload overflow và FIFO group**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
