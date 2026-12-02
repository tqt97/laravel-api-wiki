---
id: catalog-03-queues-events-broadcasting-and-realtime-broadcastwhen
title: broadcastWhen()
summary: "Tra cứu broadcastWhen(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, broadcastwhen]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# broadcastWhen()

## Bản chất

`broadcastWhen()` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function broadcastWhen(): bool
{
    return $this->status !== 'draft';
}
// Output: event draft không tạo broadcast intent; event đủ điều kiện mới đi tiếp vào broadcast flow.
```

**Bản chất.** `broadcastWhen()` lọc broadcast theo predicate tại thời điểm event được xét. Nó không xóa event domain, không ghi durable “skipped event” và không thay channel authorization.

**Khi dùng.** Dùng điều kiện deterministic như status/visibility đã được server quyết định. Nếu bỏ broadcast cần audit, ghi metric/domain event riêng thay vì suy luận từ absence ở client.

> [!NOTE]
> Predicate false nghĩa là không có fan-out; client không thể phân biệt “không đủ điều kiện” với “mất transport” nếu domain không có snapshot/API reconciliation.

## Khi dùng

Dùng điều kiện deterministic như status/visibility đã được server quyết định. Nếu bỏ broadcast cần audit, ghi metric/domain event riêng thay vì suy luận từ absence ở client.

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
