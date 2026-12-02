---
id: catalog-03-queues-events-events-notifications-mail-notification-sendnow
title: Notification::sendNow()
summary: "Tra cứu Notification::sendNow(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-sendnow]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::sendNow()

## Bản chất

`Notification::sendNow()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::sendNow($user, new InvoiceReady($invoice));
// Output: channel được xử lý đồng bộ trong call path, kể cả notification có ShouldQueue.
```

**Bản chất.** `sendNow()` bypass queue cho lần gửi này; provider latency/exception đi thẳng vào caller và có thể làm request fail.

**Khi dùng.** Chỉ dùng cho notification nhỏ khi caller thực sự cần xử lý ngay. Không dùng để biến delivery provider thành exactly-once.

> [!WARNING]
> `sendNow()` kéo latency và exception của provider vào request hiện tại; nếu provider timeout sau khi đã nhận message, retry ở caller vẫn có thể gửi trùng. Chỉ dùng khi deadline rõ và có delivery/idempotency strategy.

## Khi dùng

Chỉ dùng cho notification nhỏ khi caller thực sự cần xử lý ngay. Không dùng để biến delivery provider thành exactly-once.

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
