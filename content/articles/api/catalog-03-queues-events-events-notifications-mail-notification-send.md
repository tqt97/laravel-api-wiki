---
id: catalog-03-queues-events-events-notifications-mail-notification-send
title: Notification::send()
summary: "Tra cứu Notification::send(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-send]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::send()

## Bản chất

`Notification::send()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::send($users, new InvoiceReady($invoice));
// Output: notification được route tới các notifiable; queue hay sync phụ thuộc notification contract.
```

**Bản chất.** `send()` dispatch notification qua `via()` của từng recipient. Nếu notification implement `ShouldQueue`, channel work được enqueue; API không phải provider delivery receipt.

**Khi dùng.** Dùng khi gửi tới tập user/model đã resolve. Chọn queue/connection theo channel và giữ notification idempotent nếu provider retry.

> [!NOTE]
> Một notification có thể fan-out thành nhiều channel và mỗi channel có retry/queue riêng. Assert recipient, channel và payload theo từng channel; dùng sandbox/provider test để phân biệt “đã route” với “provider đã accept/deliver”.

## Khi dùng

Dùng khi gửi tới tập user/model đã resolve. Chọn queue/connection theo channel và giữ notification idempotent nếu provider retry.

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
