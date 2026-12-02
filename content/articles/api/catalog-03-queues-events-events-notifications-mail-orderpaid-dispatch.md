---
id: catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch
title: OrderPaid::dispatch()
summary: "Tra cứu OrderPaid::dispatch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, orderpaid-dispatch]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-event-dispatch, catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit]
updated: 2026-12-02
---
# OrderPaid::dispatch()

## Bản chất

`OrderPaid::dispatch()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Bảng tổng quan API / Event dispatch và listener**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
OrderPaid::dispatch($order);
// Output: event class được dispatch tới listener; return value không phải delivery receipt.
```

**Bản chất.** Static dispatch trên event class biểu đạt một domain fact; listener thực hiện phản ứng. Tách side effect ra listener giúp caller không cần biết cache, email hay search indexing.

**Khi dùng.** Dùng cho domain fact có thể có nhiều consumer. Nếu caller cần kết quả đồng bộ hoặc phải rollback cùng mutation, gọi application service trong transaction thay vì trông chờ listener.

> [!NOTE]
> Event dispatch chỉ là điểm bắt đầu của fan-out: một listener sync có thể làm caller fail, còn listener queued có thể thất bại sau đó. Test riêng số lần dispatch, listener failure và provider side effect; không dùng `assertDispatched()` làm delivery receipt.

## Khi dùng

Dùng cho domain fact có thể có nhiều consumer. Nếu caller cần kết quả đồng bộ hoặc phải rollback cùng mutation, gọi application service trong transaction thay vì trông chờ listener.

## Khi không dùng

Test riêng số lần dispatch, listener failure và provider side effect; không dùng `assertDispatched()` làm delivery receipt.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)
- [ShouldQueueAfterCommit](./catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Bảng tổng quan API / Event dispatch và listener**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
