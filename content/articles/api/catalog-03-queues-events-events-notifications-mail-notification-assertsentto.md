---
id: catalog-03-queues-events-events-notifications-mail-notification-assertsentto
title: Notification::assertSentTo(...)
summary: "Tra cứu Notification::assertSentTo(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-assertsentto]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::assertSentTo(...)

## Bản chất

`Notification::assertSentTo(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::assertSentTo($user, InvoiceReady::class, function (InvoiceReady $notification): bool {
    return $notification->invoice->is($invoice);
});
// Output: fake xác nhận đúng notifiable và notification payload predicate.
```

**Bản chất.** `assertSentTo()` match recipient/class và có thể kiểm tra payload bằng callback; nó không chứng minh channel nào đã gửi thành công nếu notification fan-out nhiều channel.

**Khi dùng.** Dùng để test routing tới user/model cụ thể, kết hợp assertion channel/payload khi mỗi channel có contract khác nhau.

> [!NOTE]
> Nếu notification bị `shouldSend()` veto hoặc queue chưa chạy, assertion behavior phụ thuộc fake path đang test. Tách orchestration assertion khỏi worker/provider integration test.

## Khi dùng

Dùng để test routing tới user/model cụ thể, kết hợp assertion channel/payload khi mỗi channel có contract khác nhau.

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
