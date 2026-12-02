---
id: catalog-03-queues-events-events-notifications-mail-notificationsending
title: NotificationSending
summary: "Tra cứu NotificationSending: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notificationsending]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# NotificationSending

## Bản chất

`NotificationSending` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::listen(NotificationSending::class, function (NotificationSending $event): ?bool {
    return $event->channel === 'mail' && $event->notifiable->allowsMail();
});
// Output: listener chạy trước channel send; trả false để veto riêng recipient/channel này.
```

**Bản chất.** `NotificationSending` là pre-send event và cho phép listener trả `false` để ngăn một lần gửi. Nó không thay authorization policy tổng quát và không tạo audit record nếu listener chỉ veto trong memory.

**Khi dùng.** Dùng cho consent/business veto tại boundary channel khi notification đã được route. Ghi reason/metric nếu business cần biết vì sao channel bị bỏ qua.

> [!WARNING]
> Không dùng `NotificationSending` thay cho authorization hoặc idempotency. Hai worker có thể cùng qua predicate; delivery key/unique constraint vẫn cần nếu gửi trùng gây hậu quả.

## Khi dùng

Dùng cho consent/business veto tại boundary channel khi notification đã được route. Ghi reason/metric nếu business cần biết vì sao channel bị bỏ qua.

## Khi không dùng

> [!WARNING] > Không dùng `NotificationSending` thay cho authorization hoặc idempotency.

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
