---
id: catalog-03-queues-events-events-notifications-mail-savequietly
title: saveQuietly()
summary: "Tra cứu saveQuietly(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, savequietly]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# saveQuietly()

## Bản chất

`saveQuietly()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Queued listener: retry, queue và failure callback / Model observers và event suppression**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->saveQuietly();
// Output: model được lưu nhưng model events của lần save này bị suppress.
```

**Bản chất.** `saveQuietly()` chỉ suppress events trong lần save của model đó; nó không bypass database constraint, cast, dirty checking hoặc authorization.

**Khi dùng.** Dùng khi caller đã tự thực hiện side effect/invalidation tương ứng và muốn tránh observer chạy lại. Đặt tên service/method rõ để suppression không bị dùng âm thầm.

> [!NOTE]
> Khi kiểm tra, DB write vẫn hoàn tất dù observer không chạy, và constraint/rollback vẫn được xử lý như write bình thường. Không dùng để che một invariant mà observer đang bảo vệ; phải chuyển invariant đó xuống database hoặc application service.

## Khi dùng

Dùng khi caller đã tự thực hiện side effect/invalidation tương ứng và muốn tránh observer chạy lại. Đặt tên service/method rõ để suppression không bị dùng âm thầm.

## Khi không dùng

Không dùng để che một invariant mà observer đang bảo vệ; phải chuyển invariant đó xuống database hoặc application service.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Queued listener: retry, queue và failure callback / Model observers và event suppression**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
