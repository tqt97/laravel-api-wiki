---
id: catalog-03-queues-events-events-notifications-mail-shoulddispatchaftercommit
title: ShouldDispatchAfterCommit
summary: "Tra cứu ShouldDispatchAfterCommit: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shoulddispatchaftercommit]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# ShouldDispatchAfterCommit

## Bản chất

`ShouldDispatchAfterCommit` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class OrderPaid implements ShouldDispatchAfterCommit
{
    public function __construct(public int $orderId) {}
}

DB::transaction(fn () => OrderPaid::dispatch($order->id));
// Output: event chỉ được dispatch sau commit; rollback thì event không được phát.
```

**Bản chất.** `ShouldDispatchAfterCommit` trì hoãn chính event dispatch đến khi transaction thành công. Nó khác `ShouldQueueAfterCommit` ở điểm boundary: một cái điều khiển event publication, một cái điều khiển enqueue của queued listener.

**Khi dùng.** Dùng khi mọi listener của domain event đều không được nhìn thấy transaction chưa commit. Với event cần durable publication, kết hợp outbox vì DB commit và broker publish vẫn là hai hệ thống.

> [!NOTE]
> Khi kiểm tra, event chỉ tồn tại sau commit nếu đó là contract đã chọn; rollback không được tạo projection/mail, còn listener sync/queued phải có outcome riêng. Nếu rollback vẫn cần audit, ghi compensating record/outbox thay vì trông chờ event đã bị bỏ.

## Khi dùng

Dùng khi mọi listener của domain event đều không được nhìn thấy transaction chưa commit. Với event cần durable publication, kết hợp outbox vì DB commit và broker publish vẫn là hai hệ thống.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
