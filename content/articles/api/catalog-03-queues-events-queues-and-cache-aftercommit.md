---
id: catalog-03-queues-events-queues-and-cache-aftercommit
title: ->afterCommit()
summary: "Tra cứu ->afterCommit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, aftercommit]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ->afterCommit()

## Bản chất

`->afterCommit()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($invoiceId): void {
    Invoice::query()->whereKey($invoiceId)->update(['status' => 'paid']);
    RebuildInvoiceProjection::dispatch($invoiceId)->afterCommit();
});
// Output: job chỉ được enqueue sau commit thành công; rollback thì không enqueue job này.
```

**Bản chất.** `afterCommit()` tránh worker đọc transaction state chưa commit. Nó không tạo transaction chung giữa database và broker; process có thể chết sau commit trước khi publish.

**Khi dùng.** Dùng cho job đọc row vừa ghi hoặc projection. Nếu mất event sau commit không chấp nhận được, ghi outbox row trong cùng transaction rồi publish/retry riêng.

> [!IMPORTANT]
> Khi kiểm tra, rollback không tạo job, commit mới làm job khả dụng; process/broker failure giữa hai bước vẫn có thể làm mất intent. `afterCommit()` giải quyết visibility, không giải quyết durability.

## Khi dùng

Dùng cho job đọc row vừa ghi hoặc projection. Nếu mất event sau commit không chấp nhận được, ghi outbox row trong cùng transaction rồi publish/retry riêng.

## Khi không dùng

``` **Bản chất.** `afterCommit()` tránh worker đọc transaction state chưa commit.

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
