---
id: catalog-03-queues-events-queues-and-cache-queue-assertpushed
title: Queue::assertPushed(...)
summary: "Tra cứu Queue::assertPushed(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-assertpushed]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Queue::assertPushed(...)

## Bản chất

`Queue::assertPushed(...)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Event sau commit / API mở rộng trong phiên bản hiện hành**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Queue::assertPushed(ProcessPodcast::class, [
    'podcast' => $podcast,
    'status' => 'pending',
]);
// Output: assertion pass khi job ProcessPodcast có property khớp contract.
```

**Bản chất.** Queue/Bus/Event/Notification fakes cũng nhận array properties để match dispatched object; scalar được so strict và Eloquent model bằng `is()`. Đây là so khớp payload dispatch trong test, không phải assertion worker đã chạy.

**Khi dùng.** Dùng để assert invariant payload như tenant ID, status hoặc routing property trước khi tách test worker/provider. Với job cần kiểm tra closure/model predicate, dùng assertion callback để tránh so khớp object snapshot quá rộng.

Worker command `queue:work --memory=60%` (Laravel 13) nhận tỷ lệ trên PHP `memory_limit`, tiện đặt recycle threshold theo container; nó không phải giới hạn cứng cách ly memory mỗi job. Queue assertion không chứng minh worker xử lý thành công hay provider effect xảy ra.

> [!NOTE]
> Fake chỉ kiểm tra dispatch/payload; thêm test serialization, queue worker và provider effect riêng. `--memory` là ngưỡng recycle worker, không phải sandbox memory cho từng job.

- `Queue::route(Job::class, connection: ..., queue: ...)`: định tuyến mặc định tập trung theo job class.
- Attributes queue (`#[Tries]`, `#[Backoff]`, `#[Timeout]`, `#[FailOnTimeout]`, `#[RetryFor]`, `#[UniqueFor]`, `#[DebounceFor]`) được giải thích ở card retry/debounce; khi trộn với method/property/worker config phải kiểm tra precedence.
- `queue:pause --all` / `queue:resume --all`: pause/resume queue trên mọi connection; không drain hoặc hủy job đang chạy.
- `#[DebounceFor]` trên queued listener: gộp burst event theo `debounceId()`; chỉ dùng khi bỏ qua trạng thái trung gian là đúng nghiệp vụ.
- PhpRedis retry lệnh an toàn và `REDIS_COMMAND_RETRIES`: không áp dụng retry tùy tiện với lệnh ghi có thể chạy rồi mất response.
- `Cache::touch`: kéo dài TTL mà không get/put lại item.
- Cache default prefix và serialized object policy đổi khi upgrade 13; xem catalog API khác.
- Custom queue driver cần triển khai các inspection methods mới trên Queue contract: `pendingSize`, `delayedSize`, `reservedSize`, `creationTimeOfOldestPendingJob`.

## Khi dùng

Dùng để assert invariant payload như tenant ID, status hoặc routing property trước khi tách test worker/provider. Với job cần kiểm tra closure/model predicate, dùng assertion callback để tránh so khớp object snapshot quá rộng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Event sau commit / API mở rộng trong phiên bản hiện hành**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
