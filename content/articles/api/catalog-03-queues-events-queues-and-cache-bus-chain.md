---
id: catalog-03-queues-events-queues-and-cache-bus-chain
title: Bus::chain([...])
summary: "Tra cứu Bus::chain([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, bus-chain]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Bus::chain([...])

## Bản chất

`Bus::chain([...])` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::chain([
    new GenerateInvoicePdf($invoiceId),
    new SendInvoiceEmail($invoiceId),
])->onQueue('invoices')->dispatch();
// Output: job sau chỉ chạy khi job trước thành công theo chain semantics.
```

**Bản chất.** Chain biểu diễn thứ tự giữa các job; failure của một job dừng các job sau theo semantics chain. Chain không phải transaction và không rollback side effect đã hoàn thành.

**Khi dùng.** Dùng cho workflow tuần tự có state/recovery rõ. Với fan-out và aggregate status, dùng batch; với invariant DB, dùng transaction/outbox riêng.

> [!NOTE]
> Nếu job thứ hai fail, job sau không tự chạy và job đầu không được rollback; retry chain có thể lặp side effect của bước đầu. Persist step status/idempotency key nếu workflow cần resume hoặc operator retry từng bước.

## Khi dùng

Dùng cho workflow tuần tự có state/recovery rõ. Với fan-out và aggregate status, dùng batch; với invariant DB, dùng transaction/outbox riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
