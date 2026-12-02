---
id: catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit
title: ShouldQueueAfterCommit
summary: "Tra cứu ShouldQueueAfterCommit: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldqueueaftercommit]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# ShouldQueueAfterCommit

## Bản chất

`ShouldQueueAfterCommit` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Bảng tổng quan API / Event dispatch và listener**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class UpdateSearchProjection implements ShouldQueueAfterCommit
{
    public function handle(OrderPaid $event): void
    {
        // Đọc trạng thái sau commit; handler vẫn phải idempotent.
    }
}

// Output: listener chỉ được enqueue sau khi transaction commit thành công.
```

**Bản chất.** `ShouldQueueAfterCommit` làm listener queue đợi transaction hiện hành commit trước khi enqueue. Nó ngăn consumer thấy dữ liệu chưa commit nhưng không tạo atomicity giữa DB và queue broker.

**Khi dùng.** Dùng cho projection/email/indexing đọc record vừa thay đổi. Nếu mất event sau commit là không chấp nhận được, cần transactional outbox và publisher retry.

> [!IMPORTANT]
> Khi kiểm tra, rollback không enqueue listener, commit mới enqueue listener, còn crash sau commit vẫn để lộ khoảng trống DB đã commit nhưng queue chưa nhận. `ShouldQueueAfterCommit` chỉ điều chỉnh thời điểm enqueue; không biến database commit và queue publish thành một transaction chung.

| API/cấu hình | Ý nghĩa | Giới hạn |
| --- | --- | --- |
| `Event::listen(Event::class, Listener::class)` | Đăng ký listener | Thứ tự/listener discovery là cấu hình app; không đảm bảo delivery bền vững |
| `ShouldQueue` trên listener | Listener được đẩy vào queue | Thêm retry, serialization và failure modes của queue |
| `ShouldQueueAfterCommit` trên listener | Chỉ enqueue listener sau commit | Tránh consumer đọc dữ liệu chưa commit; không thay outbox |
| `ShouldHandleEventsAfterCommit` | Chờ transaction commit trước khi xử lý model event | Không thay transactional outbox; process có thể chết sau commit trước dispatch |
| `ShouldDispatchAfterCommit` trên event | Delay event dispatch đến commit | Tương tự: commit và broker không thành một transaction chung |
| `Event::fake()` | Chặn event thật và ghi nhận dispatch trong test | Fake trước hành động; một số event framework cần `except()` hoặc `fakeFor()` |
| `Event::assertDispatched(...)` | Khẳng định dispatch và kiểm tra payload | Không kiểm tra listener đã chạy thành công |

## Khi dùng

Dùng cho projection/email/indexing đọc record vừa thay đổi. Nếu mất event sau commit là không chấp nhận được, cần transactional outbox và publisher retry.

## Khi không dùng

| API/cấu hình | Ý nghĩa | Giới hạn | | --- | --- | --- | | `Event::listen(Event::class, Listener::class)` | Đăng ký listener | Thứ tự/listener discovery là cấu hình app; không đảm bảo delivery bền vững | | `ShouldQueue` trên listener | Listener được đẩy vào queue | Thêm retry, serialization và failure modes của queue | | `ShouldQueueAfterCommit` trên listener | Chỉ enqueue listener sau commit | Tránh consumer đọc dữ liệu chưa commit; không thay outbox | | `ShouldHandleEventsAfterCommit` | Chờ transaction commit trước khi xử lý model event | Không thay transactional outbox; process có thể chết sau commit trước dispatch | | `ShouldDispatchAfterCommit` trên event | Delay event dispatch đến commit | Tương tự: commit và broker không thành một transaction chung | | `Event::fake()` | Chặn event thật và ghi nhận dispatch trong test | Fake trước hành động; một số event framework cần `except()` hoặc `fakeFor()` | | `Event::assertDispatched(...)` | Khẳng định dispatch và kiểm tra payload | Không kiểm tra listener đã chạy thành công |

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Bảng tổng quan API / Event dispatch và listener**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
