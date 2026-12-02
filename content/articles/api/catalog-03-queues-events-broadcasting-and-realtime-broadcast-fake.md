---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcast-fake
title: Broadcast::fake()
summary: "Tra cứu Broadcast::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcast-fake]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# Broadcast::fake()

## Bản chất

`Broadcast::fake()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Mercure connector trong Laravel Echo / Kiểm thử event và broadcast contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Broadcast::fake();

broadcast(new OrderStatusChanged(42, 'shipped'));

Broadcast::assertBroadcasted(OrderStatusChanged::class, function ($event, $channels): bool {
    return $event->orderId === 42;
});

// Output: kiểm tra event/channel/payload mà không mở kết nối WebSocket thật.
```

**Bản chất.** `Broadcast::fake()` chặn transport broadcast và cho phép assert event/channel. Nó không chứng minh queue worker đã xử lý hoặc client đã subscribe/nhận.

**Khi dùng.** Dùng để kiểm tra broadcast contract server-side; bổ sung feature/integration test cho channel authorization và Echo/Reverb khi cần kiểm tra network behavior.

> [!NOTE]
> Assert cả channel instance/name, payload và điều kiện event; fake không mở socket, không chạy authorization endpoint và không render Echo. Tách contract test cho Reverb/Pusher và browser test cho reconnect/client behavior.

Server driver và Echo connector là hai cấu hình riêng: `MERCURE_URL` dùng server publish, `MERCURE_PUBLIC_URL` dùng browser subscribe. Xác minh CORS, cookie/credentials, JWT topic authorization và HTTPS xuyên proxy. Native `EventSource` giới hạn cách gửi header tùy trình duyệt; không nhét token dài hạn vào query URL/log. Mercure publish đồng bộ mặc định; `MERCURE_ASYNC=true` đưa publish qua queue. Reconnect không bảo đảm replay event đã lỡ; tải lại state từ API/outbox khi cần.

## Khi dùng

Dùng để kiểm tra broadcast contract server-side; bổ sung feature/integration test cho channel authorization và Echo/Reverb khi cần kiểm tra network behavior.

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
