---
id: catalog-03-queues-events-broadcasting-and-realtime-queue
title: #[Queue(...)]
summary: "Tra cứu #[Queue(...)]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# #[Queue(...)]

## Bản chất

`#[Queue(...)]` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Queue('realtime')]
final class ProductPriceChanged implements ShouldBroadcast
{
    // broadcastOn(), broadcastWith()...
}
// Output: broadcast job mặc định dùng queue `realtime` nếu routing khác không override.
```

**Bản chất.** `#[Queue]` đặt queue metadata tại class broadcast. Nó không tạo worker, không kiểm tra queue health và không override mọi cấu hình dispatch/caller.

**Khi dùng.** Dùng để cố định routing cho nhóm broadcast có SLO riêng. Đặt queue server-side và theo dõi queue age/worker capacity.

> [!NOTE]
> Khi kiểm tra, nên kiểm tra hai dispatch: dispatch mặc định mang queue `realtime`, còn `onQueue('urgent')` override được queue attribute. Queue `realtime` có thể hết worker trong khi event vẫn enqueue thành công; cần alert queue age.

## Khi dùng

Dùng để cố định routing cho nhóm broadcast có SLO riêng. Đặt queue server-side và theo dõi queue age/worker capacity.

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
