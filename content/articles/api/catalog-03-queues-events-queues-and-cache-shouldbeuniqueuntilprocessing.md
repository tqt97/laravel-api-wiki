---
id: catalog-03-queues-events-queues-and-cache-shouldbeuniqueuntilprocessing
title: ShouldBeUniqueUntilProcessing
summary: "Tra cứu ShouldBeUniqueUntilProcessing: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldbeuniqueuntilprocessing]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ShouldBeUniqueUntilProcessing

## Bản chất

`ShouldBeUniqueUntilProcessing` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class RefreshSearchDocument implements ShouldQueue, ShouldBeUniqueUntilProcessing
{
    public function uniqueId(): string
    {
        return 'product:'.$this->productId;
    }
}
// Output: unique lock được giữ đến lúc job bắt đầu xử lý, sau đó dispatch mới cùng key có thể được nhận.
```

**Bản chất.** `ShouldBeUniqueUntilProcessing` giải phóng uniqueness ngay trước processing thay vì giữ tới khi job hoàn tất. Nó chống enqueue burst nhưng không serialize hai handler kéo dài.

**Khi dùng.** Dùng cho refresh/latest-state jobs nơi job mới có thể chạy sau khi job cũ bắt đầu. Nếu resource không được mutate đồng thời, dùng `WithoutOverlapping` hoặc DB concurrency control thay vì unique-until-processing.

> [!NOTE]
> Khi kiểm tra, dispatch thứ hai trong lúc job cũ còn chạy bị chặn, nhưng sau khi lock release dispatch mới được phép vào; worker crash/expiry phải được quan sát riêng. Nếu mỗi dispatch chứa dữ liệu khác nhau cần xử lý, cơ chế này có thể bỏ mất work có giá trị.

## Khi dùng

Dùng cho refresh/latest-state jobs nơi job mới có thể chạy sau khi job cũ bắt đầu. Nếu resource không được mutate đồng thời, dùng `WithoutOverlapping` hoặc DB concurrency control thay vì unique-until-processing.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
