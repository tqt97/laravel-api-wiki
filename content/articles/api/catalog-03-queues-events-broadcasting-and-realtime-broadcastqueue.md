---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcastqueue
title: broadcastQueue()
summary: "Tra cứu broadcastQueue(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcastqueue]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# broadcastQueue()

## Bản chất

`broadcastQueue()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function broadcastQueue(): string
{
    return 'realtime';
}
// Output: broadcast job được route vào queue `realtime` nếu không có routing override khác.
```

**Bản chất.** `broadcastQueue()` chỉ chọn queue name cho broadcast job. Nó không tạo worker, không đảm bảo queue tồn tại và không kiểm tra backlog/SLO.

**Khi dùng.** Dùng để tách realtime workload khỏi queue nghiệp vụ nặng. Đặt worker/alert cho queue tương ứng; không lấy queue name từ request hoặc tenant input.

> [!WARNING]
> Queue đúng tên nhưng không có worker vẫn khiến dispatch “thành công” và client không nhận event. Theo dõi queue age/throughput riêng cho `realtime`.

## Khi dùng

Dùng để tách realtime workload khỏi queue nghiệp vụ nặng. Đặt worker/alert cho queue tương ứng; không lấy queue name từ request hoặc tenant input.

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
