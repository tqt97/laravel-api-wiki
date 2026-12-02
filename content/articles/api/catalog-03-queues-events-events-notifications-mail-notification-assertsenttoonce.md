---
id: catalog-03-queues-events-events-notifications-mail-notification-assertsenttoonce
title: Notification::assertSentToOnce()
summary: "Tra cứu Notification::assertSentToOnce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-assertsenttoonce]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::assertSentToOnce()

## Bản chất

`Notification::assertSentToOnce()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Mailables và transport / Assertion gửi đúng một lần**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();

$user->notify(new InvoiceReady($invoice));

Notification::assertSentToOnce($user, InvoiceReady::class);
// Output: fake xác nhận recipient nhận orchestration notification đúng một lần.
```

**Bản chất.** `assertSentToOnce()` kiểm tra số lần notification được route tới notifiable trong fake; nó không chứng minh channel/provider delivery và cần phân biệt mỗi channel nếu notification fan-out nhiều kênh.

**Khi dùng.** Dùng cho invariant không được enqueue duplicate từ application service. Kết hợp assertion channel/payload và test `shouldSend()` để tránh pass do notification bị veto.

> [!NOTE]
> Một notification có thể tạo nhiều channel attempts; “sent once” ở fake không đồng nghĩa email/SMS chỉ có một provider attempt sau retry.

## Khi dùng

Dùng cho invariant không được enqueue duplicate từ application service. Kết hợp assertion channel/payload và test `shouldSend()` để tránh pass do notification bị veto.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Mailables và transport / Assertion gửi đúng một lần**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
