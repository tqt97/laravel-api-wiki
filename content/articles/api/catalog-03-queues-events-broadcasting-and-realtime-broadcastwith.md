---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcastwith
title: broadcastWith()
summary: "Tra cứu broadcastWith(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcastwith]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# broadcastWith()

## Bản chất

`broadcastWith()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function broadcastWith(): array
{
    return ['order_id' => $this->orderId, 'status' => $this->status];
}
// Output: payload chỉ chứa allowlisted fields; relation/model attributes không tự lọt vào broadcast.
```

**Bản chất.** `broadcastWith()` thay payload mặc định bằng allowlist do event kiểm soát. Nó không authorize channel, không mã hóa payload và không tự version schema.

**Khi dùng.** Dùng primitive/versioned fields, tránh serialize raw model/relation và giữ payload nhỏ để giảm fan-out cost. Khi đổi schema, version field hoặc giữ compatibility window.

> [!NOTE]
> Assert payload không chứa hidden/relation/tenant data ngoài scope. Payload allowlist không thay authorization; private channel và policy resource vẫn phải kiểm tra độc lập.

## Khi dùng

Dùng primitive/versioned fields, tránh serialize raw model/relation và giữ payload nhỏ để giảm fan-out cost. Khi đổi schema, version field hoặc giữ compatibility window.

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
