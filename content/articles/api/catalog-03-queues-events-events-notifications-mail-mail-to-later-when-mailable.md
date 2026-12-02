---
id: catalog-03-queues-events-events-notifications-mail-mail-to-later-when-mailable
title: Mail::to(...)->later($when, $mailable)
summary: "Tra cứu Mail::to(...)->later($when, $mailable): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-to-later-when-mailable]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::to(...)->later($when, $mailable)

## Bản chất

`Mail::to(...)->later($when, $mailable)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::to($user->email)->later(now()->addMinutes(5), new Reminder($invoice));
// Output: mail job chỉ khả dụng sau thời điểm delay theo queue backend.
```

**Bản chất.** `later()` kết hợp mail queue với delay; nó không tự hủy reminder khi invoice đã paid hoặc user unsubscribe.

**Khi dùng.** Dùng cho reminder có điều kiện hủy rõ; kiểm tra state mới nhất trong job/`shouldSend()` trước khi gửi.

> [!NOTE]
> `later()` chỉ trì hoãn thời điểm job khả dụng; nó không tự hủy khi invoice đã paid hoặc user unsubscribe. Worker phải re-check state/consent tại thời điểm gửi và xử lý duplicate sau retry.

## Khi dùng

Dùng cho reminder có điều kiện hủy rõ; kiểm tra state mới nhất trong job/`shouldSend()` trước khi gửi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Notifications: channel, queue và locale / Mailables và transport**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
