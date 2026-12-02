---
id: catalog-03-queues-events-events-notifications-mail-withoutevents
title: withoutEvents()
summary: "Tra cứu withoutEvents(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, withoutevents]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# withoutEvents()

## Bản chất

`withoutEvents()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Queued listener: retry, queue và failure callback / Model observers và event suppression**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = User::withoutEvents(fn () => User::create($payload));
// Output: callback chạy với model events tạm thời bị suppress; $result vẫn là User đã tạo.
```

**Bản chất.** `withoutEvents()` suppress events trong callback scope của model; cần tránh để exception làm caller tưởng side effect event đã được phát.

**Khi dùng.** Dùng cho import/rebuild khi side effect được thay bằng batch process riêng. Với code domain thông thường, giữ events bật để không tạo đường ghi thiếu invariant.

> [!NOTE]
> `withoutEvents()` ảnh hưởng toàn bộ model events trong callback, kể cả call lồng từ service khác; exception không tự phát bù event đã bị suppress. Giới hạn scope nhỏ và ghi rõ side effect/audit thay thế.

## Khi dùng

Dùng cho import/rebuild khi side effect được thay bằng batch process riêng. Với code domain thông thường, giữ events bật để không tạo đường ghi thiếu invariant.

## Khi không dùng

``` **Bản chất.** `withoutEvents()` suppress events trong callback scope của model; cần tránh để exception làm caller tưởng side effect event đã được phát.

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
