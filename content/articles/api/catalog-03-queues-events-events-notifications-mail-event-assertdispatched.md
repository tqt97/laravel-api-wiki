---
id: catalog-03-queues-events-events-notifications-mail-event-assertdispatched
title: Event::assertDispatched(...)
summary: "Tra cứu Event::assertDispatched(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-assertdispatched]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Event::assertDispatched(...)

## Bản chất

`Event::assertDispatched(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::fake();

$service->markOrderPaid($order);

Event::assertDispatched(OrderPaid::class, fn (OrderPaid $event): bool =>
    $event->orderId === $order->id
);
// Output: assertion xác nhận event và payload predicate; listener thật không chạy.
```

**Bản chất.** `assertDispatched()` kiểm tra event dispatcher đã ghi nhận event phù hợp predicate. Nó không kiểm tra listener execution, queue completion, broadcast delivery hoặc provider side effect.

**Khi dùng.** Dùng để test orchestration và payload contract ở feature/unit test. Test listener/queue/provider ở lớp riêng để không biến một assertion fake thành bằng chứng end-to-end.

> [!NOTE]
> Gọi `Event::fake()` trước hành động cần kiểm tra và assert cả số lần dispatch khi duplicate gây hậu quả. Với event framework cần chạy thật, dùng `fakeFor()`/`except()` có chọn lọc.

## Khi dùng

Dùng để test orchestration và payload contract ở feature/unit test. Test listener/queue/provider ở lớp riêng để không biến một assertion fake thành bằng chứng end-to-end.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Event dispatch và listener / Queued listener: retry, queue và failure callback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
