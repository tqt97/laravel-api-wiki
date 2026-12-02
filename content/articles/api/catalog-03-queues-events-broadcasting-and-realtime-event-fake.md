---
id: catalog-03-queues-events-broadcasting-and-realtime-event-fake
title: Event::fake()
summary: "Tra cứu Event::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-fake]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# Event::fake()

## Bản chất

`Event::fake()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Mercure connector trong Laravel Echo / Kiểm thử event và broadcast contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::fake();

OrderStatusChanged::dispatch(42, 'shipped');

Event::assertDispatched(OrderStatusChanged::class, function ($event): bool {
    return $event->orderId === 42 && $event->status === 'shipped';
});

// Output: event thật không chạy; assertion chỉ xác nhận dispatch/payload.
```

**Bản chất.** `Event::fake()` chặn event dispatcher trong test và ghi nhận event được dispatch. Nó không chạy listener, queue, broadcast driver hay browser.

**Khi dùng.** Dùng unit/feature test để kiểm tra event được phát đúng thời điểm và payload. Với test listener, dùng `Event::fake([...])` có chọn lọc hoặc test handler riêng; đừng kết luận delivery production từ fake.

> [!NOTE]
> Đặt fake trước call path cần kiểm tra; nếu assert listener mà fake toàn bộ event, listener sẽ không chạy và test có thể “pass giả”. Dùng `fakeFor()`/`except()` hoặc test handler riêng khi cần kiểm tra downstream.

## Khi dùng

Dùng unit/feature test để kiểm tra event được phát đúng thời điểm và payload. Với test listener, dùng `Event::fake([...])` có chọn lọc hoặc test handler riêng; đừng kết luận delivery production từ fake.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Mercure connector trong Laravel Echo / Kiểm thử event và broadcast contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
