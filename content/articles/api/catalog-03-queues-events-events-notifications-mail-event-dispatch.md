---
id: catalog-03-queues-events-events-notifications-mail-event-dispatch
title: Event::dispatch(...)
summary: "Tra cứu Event::dispatch(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-dispatch]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit]
updated: 2026-12-02
---
# Event::dispatch(...)

## Bản chất

`Event::dispatch(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Bảng tổng quan API / Event dispatch và listener**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::dispatch(new OrderPaid($order));
// Output: facade chuyển event object qua dispatcher hiện tại; listener sync/queued tùy contract của listener.
```

**Bản chất.** `Event::dispatch()` là facade-level entrypoint hữu ích khi event object đã được tạo hoặc cần dispatch dynamic. Nó không làm event durable hơn static dispatch và không trả provider/consumer delivery receipt.

**Khi dùng.** Dùng khi caller cần truyền event object đã cấu hình hoặc code đang làm việc qua dispatcher facade. Giữ event immutable và không nhét quyết định authorization/request state vào event.

> [!NOTE]
> Khi kiểm tra, listener nhận đúng event object và số lần dispatch đúng invariant (thường là một lần); facade call thành công không chứng minh listener đã ACK. Nếu event phải đợi transaction, dùng `ShouldDispatchAfterCommit`/outbox thay vì đổi entrypoint.

## Khi dùng

Dùng khi caller cần truyền event object đã cấu hình hoặc code đang làm việc qua dispatcher facade. Giữ event immutable và không nhét quyết định authorization/request state vào event.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [ShouldQueueAfterCommit](./catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Bảng tổng quan API / Event dispatch và listener**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
