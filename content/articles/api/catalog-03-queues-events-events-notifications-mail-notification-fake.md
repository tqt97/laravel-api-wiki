---
id: catalog-03-queues-events-events-notifications-mail-notification-fake
title: Notification::fake()
summary: "Tra cứu Notification::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-fake]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::fake()

## Bản chất

`Notification::fake()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();
$user->notify(new InvoiceReady($invoice));
// Output: channel dispatch bị fake; provider thật không được gọi.
```

**Bản chất.** `Notification::fake()` chặn channel dispatch và giữ record để assertion; nó không render template hoặc gọi provider.

**Khi dùng.** Dùng unit/feature test cho routing và payload. Dùng sandbox/contract test riêng cho mail/SMS/push provider.

> [!NOTE]
> Khi kiểm tra, fake được cài trước action, notification được ghi vào fake khi orchestration chạy, còn provider thật không nhận request. Nhánh `shouldSend()` false và delivery/retry phải có test riêng; fake pass không phải delivery proof.

## Khi dùng

Dùng unit/feature test cho routing và payload. Dùng sandbox/contract test riêng cho mail/SMS/push provider.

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
