---
id: catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast
title: ShouldBroadcast
summary: "Tra cứu ShouldBroadcast: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldbroadcast]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow, catalog-03-queues-events-broadcasting-and-realtime-broadcastwith]
updated: 2026-12-02
---
# ShouldBroadcast

## Bản chất

`ShouldBroadcast` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class OrderStatusChanged implements ShouldBroadcast
{
    public function broadcastOn(): array
    {
        return [new PrivateChannel('orders.'.$this->orderId)];
    }
}
// Output: event được đưa qua queue broadcast; HTTP request không phải chờ transport hoàn tất.
```

**Bản chất.** `ShouldBroadcast` chuyển broadcast thành queued work. Queue retry/serialization và worker health trở thành một phần delivery contract.

**Khi dùng.** Dùng cho realtime best-effort khi client có thể reconnect/reconcile bằng HTTP. Kết hợp after-commit khi event đọc state vừa ghi.

> [!NOTE]
> Khi queue backlog vượt SLO, event có thể đến sau state hiện tại; khi browser offline/reconnect, event có thể bị bỏ qua hoàn toàn. Test bằng cách đo queue age và bắt client re-sync qua HTTP/read model, không chỉ assert job đã chạy.

## Khi dùng

Dùng cho realtime best-effort khi client có thể reconnect/reconcile bằng HTTP. Kết hợp after-commit khi event đọc state vừa ghi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)
- [broadcastWith()](./catalog-03-queues-events-broadcasting-and-realtime-broadcastwith)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
