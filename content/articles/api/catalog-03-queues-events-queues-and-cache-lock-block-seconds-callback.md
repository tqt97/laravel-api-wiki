---
id: catalog-03-queues-events-queues-and-cache-lock-block-seconds-callback
title: $lock->block($seconds, $callback)
summary: "Tra cứu $lock->block($seconds, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, lock-block-seconds-callback]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# $lock->block($seconds, $callback)

## Bản chất

`$lock->block($seconds, $callback)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$lock = Cache::lock('invoice:'.$invoiceId, 30);

$lock->block(5, function (): void {
    $this->reconcileInvoice($this->invoiceId);
});
// Output: worker chờ tối đa 5 giây để lấy lock; hết thời gian sẽ ném LockTimeoutException.
```

**Bản chất.** `block()` retry việc acquire trong một cửa sổ hữu hạn rồi mới chạy callback. Thời gian chờ này là contention budget, không phải thời gian TTL; lock sau khi acquire vẫn chỉ sống 30 giây trong ví dụ.

**Khi dùng.** Dùng khi bỏ qua ngay sẽ làm mất một cơ hội xử lý và mức chờ vài giây rẻ hơn việc release/requeue job. Với HTTP request, đặt wait ngắn để không biến lock contention thành thread exhaustion.

> [!WARNING]
> Bắt riêng `LockTimeoutException` và quyết định retry, trả conflict hoặc chuyển sang queue. Không nuốt exception rồi báo thành công, vì caller sẽ mất tín hiệu rằng critical section chưa chạy.

## Khi dùng

Dùng khi bỏ qua ngay sẽ làm mất một cơ hội xử lý và mức chờ vài giây rẻ hơn việc release/requeue job. Với HTTP request, đặt wait ngắn để không biến lock contention thành thread exhaustion.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
