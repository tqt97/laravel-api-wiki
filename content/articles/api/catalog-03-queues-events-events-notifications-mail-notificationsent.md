---
id: catalog-03-queues-events-events-notifications-mail-notificationsent
title: NotificationSent
summary: "Tra cứu NotificationSent: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notificationsent]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# NotificationSent

## Bản chất

`NotificationSent` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::listen(NotificationSent::class, function (NotificationSent $event): void {
    DeliveryMetric::recordAttempt($event->notification, $event->channel, $event->response);
});
// Output: channel adapter đã trả response; metric ghi nhận attempt theo semantics của adapter.
```

**Bản chất.** `NotificationSent` phát sau khi channel adapter hoàn tất theo semantics của nó. Response có thể là provider response hoặc object channel, không phải bằng chứng người nhận đã đọc hay message đã giao cuối cùng.

**Khi dùng.** Dùng để ghi latency, provider message ID và delivery attempt. Lưu delivery key trước/sau provider call theo protocol của provider để reconciliation được khi connection mất.

> [!WARNING]
> Provider có thể accept message rồi app chết trước khi listener ghi metric; cũng có thể timeout sau khi provider đã nhận. Không retry từ listener một cách mù vì có thể duplicate side effect.

## Khi dùng

Dùng để ghi latency, provider message ID và delivery attempt. Lưu delivery key trước/sau provider call theo protocol của provider để reconciliation được khi connection mất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Model observers và event suppression / Notifications: channel, queue và locale**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
