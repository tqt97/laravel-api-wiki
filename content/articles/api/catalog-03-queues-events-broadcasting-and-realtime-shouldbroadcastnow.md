---
id: catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow
title: ShouldBroadcastNow
summary: "Tra cứu ShouldBroadcastNow: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldbroadcastnow]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-broadcastwith]
updated: 2026-12-02
---
# ShouldBroadcastNow

## Bản chất

`ShouldBroadcastNow` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class InventoryChanged implements ShouldBroadcastNow
{
    public function broadcastOn(): array
    {
        return [new PrivateChannel('inventory.'.$this->sku)];
    }
}
// Output: broadcast chạy đồng bộ trong call path hiện tại.
```

**Bản chất.** `ShouldBroadcastNow` bỏ queue cho broadcast và đưa transport latency/exception vào request hoặc command đang gọi.

**Khi dùng.** Dùng khi client cần tín hiệu cập nhật nhanh và có thể fetch lại state từ server sau reconnect. Không dùng broadcast làm nguồn sự thật, command durable hoặc bằng chứng mutation đã commit; provider/queue chậm phải được tách khỏi request path.

> [!WARNING]
> Transport exception sẽ đi thẳng vào caller và có thể làm request fail; transport trả thành công vẫn chưa phải browser acknowledgement. Đặt timeout phù hợp endpoint và đo p95/p99 latency trước khi dùng `ShouldBroadcastNow`.

## Khi dùng

Dùng khi client cần tín hiệu cập nhật nhanh và có thể fetch lại state từ server sau reconnect. Không dùng broadcast làm nguồn sự thật, command durable hoặc bằng chứng mutation đã commit; provider/queue chậm phải được tách khỏi request path.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [broadcastWith()](./catalog-03-queues-events-broadcasting-and-realtime-broadcastwith)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
