---
id: catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name
title: Job::dispatch(...)->onQueue($name)
summary: "Tra cứu Job::dispatch(...)->onQueue($name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, job-dispatch-onqueue-name]
related: [catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when, catalog-03-queues-events-queues-and-cache-aftercommit]
updated: 2026-12-02
---
# Job::dispatch(...)->onQueue($name)

## Bản chất

`Job::dispatch(...)->onQueue($name)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$pending = GenerateInvoicePdf::dispatch($invoiceId)->onQueue('invoices');
// Output: job được enqueue vào queue `invoices`; cần worker lắng nghe đúng queue.
```

**Bản chất.** `onQueue()` chỉ định queue name cho lần dispatch; nó không khởi động worker, không đổi connection và không đảm bảo job đã được xử lý.

**Khi dùng.** Dùng để tách workload theo SLO, ví dụ `critical`, `invoices` và `low`. Worker/deploy phải khai báo queue tương ứng và job vẫn cần idempotency.

> [!NOTE]
> Khi kiểm tra, payload/inspection ghi đúng queue name và worker command đọc đúng queue đó. Dispatch thành công nhưng không có worker đúng queue vẫn tạo backlog, không phải delivery failure ngay tại caller.

## Khi dùng

Dùng để tách workload theo SLO, ví dụ `critical`, `invoices` và `low`. Worker/deploy phải khai báo queue tương ứng và job vẫn cần idempotency.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)
- [->afterCommit()](./catalog-03-queues-events-queues-and-cache-aftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Bảng tổng quan API / Dispatch API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
