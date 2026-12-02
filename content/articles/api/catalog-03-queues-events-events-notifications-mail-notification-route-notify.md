---
id: catalog-03-queues-events-events-notifications-mail-notification-route-notify
title: Notification::route(...)->notify()
summary: "Tra cứu Notification::route(...)->notify(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-route-notify]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::route(...)->notify()

## Bản chất

`Notification::route(...)->notify()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::route('mail', $address)->notify(new InvoiceReady($invoice));
// Output: notification gửi tới on-demand route; không cần một User model làm notifiable.
```

**Bản chất.** `route()` tạo on-demand notifiable với channel address được caller cung cấp; địa chỉ không tự được authorize hay canonicalize.

**Khi dùng.** Dùng cho recipient ngoài model khi address đã được server resolve. Không truyền email/phone tùy ý từ client nếu đây là flow có quyền riêng tư.

> [!NOTE]
> `route()` nhận địa chỉ do caller cung cấp, nên email/phone hợp lệ về syntax vẫn có thể là recipient không được phép. Resolve recipient từ server state, áp rate limit và redaction; không cho client tự chọn địa chỉ nhạy cảm.

## Khi dùng

Dùng cho recipient ngoài model khi address đã được server resolve. Không truyền email/phone tùy ý từ client nếu đây là flow có quyền riêng tư.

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
