---
id: catalog-03-queues-events-events-notifications-mail-shouldhandleeventsaftercommit
title: ShouldHandleEventsAfterCommit
summary: "Tra cứu ShouldHandleEventsAfterCommit: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldhandleeventsaftercommit]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# ShouldHandleEventsAfterCommit

## Bản chất

`ShouldHandleEventsAfterCommit` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class OrderObserver implements ShouldHandleEventsAfterCommit
{
    public function created(Order $order): void
    {
        OrderProjection::refresh($order->getKey());
    }
}
// Output: model observer chờ transaction hiện hành commit rồi mới xử lý event.
```

**Bản chất.** `ShouldHandleEventsAfterCommit` áp dụng boundary sau commit cho model observer/event handler. Nó tránh observer nhìn thấy state chưa commit nhưng không đảm bảo process sẽ publish lại nếu chết sau commit.

**Khi dùng.** Dùng cho observer đọc projection hoặc gửi side effect dựa trên row vừa thay đổi. Nếu publication không được phép mất, ghi outbox trong cùng transaction và xử lý outbox riêng.

> [!WARNING]
> Với nested transaction, handler chỉ nên chạy sau outer transaction commit; rollback outer phải không tạo projection/mail. Process chết sau commit vẫn có thể làm mất side effect, nên audit/outbox không được phụ thuộc riêng vào interface này.

## Khi dùng

Dùng cho observer đọc projection hoặc gửi side effect dựa trên row vừa thay đổi. Nếu publication không được phép mất, ghi outbox trong cùng transaction và xử lý outbox riêng.

## Khi không dùng

Nó tránh observer nhìn thấy state chưa commit nhưng không đảm bảo process sẽ publish lại nếu chết sau commit.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Event dispatch và listener / Queued listener: retry, queue và failure callback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
