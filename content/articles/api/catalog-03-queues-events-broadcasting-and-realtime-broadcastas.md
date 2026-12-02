---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcastas
title: broadcastAs()
summary: "Tra cứu broadcastAs(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcastas]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# broadcastAs()

## Bản chất

`broadcastAs()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function broadcastAs(): string
{
    return 'order.status-changed';
}
// Output: client nhận event name public `order.status-changed` thay vì tên class mặc định.
```

**Bản chất.** `broadcastAs()` đặt event name trên wire; Echo thường cần prefix `.` khi lắng nghe tên custom để không thêm namespace mặc định của class.

**Khi dùng.** Dùng khi public event name cần ổn định qua refactor namespace/class. Xem tên này như API contract: đổi tên cần version client hoặc compatibility window.

> [!WARNING]
> Đổi `broadcastAs()` có thể làm client cũ im lặng dù server vẫn broadcast thành công. Test exact event name, Echo listener và rollout client/server lệch phiên bản.

## Khi dùng

Dùng khi public event name cần ổn định qua refactor namespace/class. Xem tên này như API contract: đổi tên cần version client hoặc compatibility window.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
