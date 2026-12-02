---
id: catalog-03-queues-events-broadcasting-and-realtime-privatechannel
title: PrivateChannel
summary: "Tra cứu PrivateChannel: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, privatechannel]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# PrivateChannel

## Bản chất

`PrivateChannel` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **`ShouldBroadcast` và `ShouldBroadcastNow` / Private, presence và encrypted channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [new PrivateChannel('orders.'.$order->id)];
// Output: client phải qua channel authorization trước khi subscribe.
```

**Bản chất.** `PrivateChannel` yêu cầu server authorize subscriber cho channel name/resource tương ứng; nó không authorize mutation HTTP hay encrypt payload.

**Khi dùng.** Dùng cho owner/tenant-scoped updates. Channel callback phải resolve resource có scope và policy rõ, không chỉ kiểm tra user đã login.

> [!NOTE]
> Ma trận auth phải phân biệt owner, cùng tenant khác owner, khác tenant, guest và resource đã bị xóa. Subscribe thành công chỉ cấp quyền nghe channel; mutation vẫn phải đi qua route/policy riêng.

## Khi dùng

Dùng cho owner/tenant-scoped updates. Channel callback phải resolve resource có scope và policy rõ, không chỉ kiểm tra user đã login.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **`ShouldBroadcast` và `ShouldBroadcastNow` / Private, presence và encrypted channel**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
