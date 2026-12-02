---
id: catalog-03-queues-events-events-notifications-mail-shouldqueue
title: ShouldQueue
summary: "Tra cứu ShouldQueue: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldqueue]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# ShouldQueue

## Bản chất

`ShouldQueue` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class UpdateSearchIndex implements ShouldQueue
{
    public function handle(OrderPaid $event): void
    {
        SearchOrder::upsertFromDatabase($event->orderId);
    }
}
// Output: listener được đưa thành queued job thay vì chạy trong call path dispatch event.
```

**Bản chất.** `ShouldQueue` chuyển listener sang queue handler; serialization, worker timeout, retry và failed-job storage trở thành một phần contract. Event dispatch thành công chỉ chứng minh listener job đã được tạo theo queue semantics.

**Khi dùng.** Dùng cho indexing, mail, webhook và side effect không cần trả kết quả đồng bộ. Handler phải đọc lại state cần thiết và idempotent vì worker có thể retry sau khi side effect đã xảy ra.

> [!NOTE]
> Nếu listener serialize model rồi worker chạy sau khi record đổi/xóa, kết quả phải được quyết định rõ: re-query, bỏ qua, hay đưa failed workflow. Với dữ liệu vừa ghi trong transaction, `ShouldQueue` một mình vẫn có thể enqueue quá sớm; thêm after-commit contract và test rollback.

## Khi dùng

Dùng cho indexing, mail, webhook và side effect không cần trả kết quả đồng bộ. Handler phải đọc lại state cần thiết và idempotent vì worker có thể retry sau khi side effect đã xảy ra.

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
