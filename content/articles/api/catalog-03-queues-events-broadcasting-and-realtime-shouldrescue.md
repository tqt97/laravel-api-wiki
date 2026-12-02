---
id: catalog-03-queues-events-broadcasting-and-realtime-shouldrescue
title: ShouldRescue
summary: "Tra cứu ShouldRescue: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldrescue]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# ShouldRescue

## Bản chất

`ShouldRescue` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class ProductPriceChanged implements ShouldBroadcast, ShouldRescue
{
    public function broadcastOn(): array
    {
        return [new PrivateChannel('products.'.$this->productId)];
    }
}
// Output: lỗi broadcast phụ trợ được báo cáo theo rescue semantics thay vì làm hỏng mutation chính.
```

**Bản chất.** `ShouldRescue` tách lỗi broadcast khỏi flow chính theo hướng best-effort; nó không biến broadcast thành durable delivery và không được dùng để nuốt lỗi domain mutation.

**Khi dùng.** Dùng khi DB/application command đã thành công dù realtime update thất bại, và UI có cơ chế refresh/reconcile. Luôn giữ metric, alert hoặc retry/outbox cho broadcast nếu stale UI có tác động nghiệp vụ.

> [!WARNING]
> Không gắn `ShouldRescue` vào event mà broadcast là nguồn duy nhất để gửi tiền, audit hoặc webhook bắt buộc. “Không làm request fail” không đồng nghĩa “đã phát event”.

## Khi dùng

Dùng khi DB/application command đã thành công dù realtime update thất bại, và UI có cơ chế refresh/reconcile. Luôn giữ metric, alert hoặc retry/outbox cho broadcast nếu stale UI có tác động nghiệp vụ.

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
