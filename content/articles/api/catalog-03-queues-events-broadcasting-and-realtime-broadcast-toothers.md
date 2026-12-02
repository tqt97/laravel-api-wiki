---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers
title: broadcast(...)->toOthers()
summary: "Tra cứu broadcast(...)->toOthers(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcast-toothers]
related: [catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow, catalog-03-queues-events-broadcasting-and-realtime-broadcastwith]
updated: 2026-12-02
---
# broadcast(...)->toOthers()

## Bản chất

`broadcast(...)->toOthers()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Bảng tổng quan API / Gửi event tới các subscriber khác**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
broadcast(new OrderStatusChanged($order->id, $order->status))
    ->toOthers();

// Output: socket gửi mutation không nhận lại event; subscriber khác vẫn nhận.
```

**Bản chất.** `toOthers()` dùng socket ID hiện tại để loại trừ connection phát request khỏi broadcast. Nó chỉ điều chỉnh fan-out của event, không xác nhận event đã giao, không chống duplicate và không thay authorization.

**Khi dùng.** Dùng khi UI đã optimistic-update sau mutation HTTP. Event phải dùng `InteractsWithSockets`; nếu proxy làm mất `X-Socket-ID`, socket hiện tại sẽ vẫn nhận event.

> [!NOTE]
> Nếu request mất `X-Socket-ID`, chính socket phát mutation vẫn nhận event và UI có thể cập nhật hai lần. Nếu browser reconnect, event cũ không tự replay; cần `event_id`/version và endpoint snapshot để reconcile.

## Khi dùng

Dùng khi UI đã optimistic-update sau mutation HTTP. Event phải dùng `InteractsWithSockets`; nếu proxy làm mất `X-Socket-ID`, socket hiện tại sẽ vẫn nhận event.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)
- [broadcastWith()](./catalog-03-queues-events-broadcasting-and-realtime-broadcastwith)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Bảng tổng quan API / Gửi event tới các subscriber khác**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
