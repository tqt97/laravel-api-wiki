---
id: catalog-03-queues-events-events-notifications-mail-viaqueues
title: viaQueues()
summary: "Tra cứu viaQueues(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, viaqueues]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# viaQueues()

## Bản chất

`viaQueues()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function viaQueues(): array
{
    return ['mail' => 'mail-low', 'database' => 'default'];
}
// Output: mail và database notification đi vào queue name khác nhau.
```

**Bản chất.** `viaQueues()` chọn queue name theo channel, khác `viaConnections()` là chọn backend connection. Nó không biến nhiều channel thành một transaction aggregate.

**Khi dùng.** Dùng để tách SLO mail chậm khỏi database notification hoặc broadcast realtime. Worker phải lắng nghe đúng queue và failure policy phải rõ cho từng channel.

> [!WARNING]
> Notification có thể gửi thành công ở một channel và fail ở channel khác. Persist delivery status theo channel; đừng retry toàn notification mù nếu provider đã nhận một phần.

## Khi dùng

Dùng để tách SLO mail chậm khỏi database notification hoặc broadcast realtime. Worker phải lắng nghe đúng queue và failure policy phải rõ cho từng channel.

## Khi không dùng

Persist delivery status theo channel; đừng retry toàn notification mù nếu provider đã nhận một phần.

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
