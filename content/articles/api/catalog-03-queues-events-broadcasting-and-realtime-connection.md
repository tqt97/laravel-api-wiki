---
id: catalog-03-queues-events-broadcasting-and-realtime-connection
title: #[Connection(...)]
summary: "Tra cứu #[Connection(...)]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, connection]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# #[Connection(...)]

## Bản chất

`#[Connection(...)]` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Luồng và ranh giới / `ShouldBroadcast` và `ShouldBroadcastNow`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[Connection('redis')]
final class ProductPriceChanged implements ShouldBroadcast
{
    // broadcastOn(), broadcastWith()...
}
// Output: broadcast job mặc định dùng queue connection `redis` nếu không bị override.
```

**Bản chất.** `#[Connection]` chọn queue backend cho broadcast job; connection có thể khác retry/visibility/encryption semantics. Nó không đảm bảo worker đang dùng cùng connection.

**Khi dùng.** Dùng khi realtime workload cần backend/region riêng. Cấu hình connection server-side và kiểm tra worker, `retry_after`, visibility timeout cùng provider latency.

> [!WARNING]
> Khi kiểm tra, nên kiểm tra connection trong payload/queue inspection và chạy worker đúng connection đó. Sai connection thường không làm dispatch throw ngay nhưng job sẽ nằm ở backend mà worker hiện tại không đọc.

- `ShouldBroadcast`: queued broadcast; phù hợp không chặn HTTP response, nhưng cần worker/queue vận hành. Cấu hình queue `after_commit` hoặc `ShouldDispatchAfterCommit` để client không nhận state chưa commit.
- `ShouldBroadcastNow`: gửi đồng bộ trong request/process. Dễ làm tăng latency và làm lỗi broadcast ảnh hưởng luồng gọi; chỉ chọn khi thật sự cần semantics này.

`ShouldDispatchAfterCommit` xử lý thời điểm dispatch theo transaction; không tạo atomicity giữa DB commit và queue/broadcast. Nếu mất event trong khoảng commit→enqueue là không chấp nhận được, dùng transactional outbox và publisher idempotent.

## Khi dùng

Dùng khi realtime workload cần backend/region riêng. Cấu hình connection server-side và kiểm tra worker, `retry_after`, visibility timeout cùng provider latency.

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
