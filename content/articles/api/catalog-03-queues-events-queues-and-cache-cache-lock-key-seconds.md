---
id: catalog-03-queues-events-queues-and-cache-cache-lock-key-seconds
title: Cache::lock($key, $seconds)
summary: "Tra cứu Cache::lock($key, $seconds): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-lock-key-seconds]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::lock($key, $seconds)

## Bản chất

`Cache::lock($key, $seconds)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$lock = Cache::lock('invoice:'.$invoiceId, 15);

if ($lock->get()) {
    try {
        $this->reconcileInvoice($invoiceId);
    } finally {
        $lock->release();
    }
}
// Output: chỉ một worker sở hữu lease được chạy phần reconcile trong thời hạn 15 giây.
```

**Bản chất.** `Cache::lock()` tạo một distributed lease với owner token trong cache store hỗ trợ atomic lock. `get()` không chờ; nếu lock đang bị giữ, nó trả `false` và callback/critical section không được chạy.

**Khi dùng.** Dùng để giảm xử lý đồng thời trên cùng resource như invoice, webhook hoặc rebuild projection. Chọn TTL dài hơn thời gian xử lý bình thường nhưng ngắn hơn thời gian cần bảo vệ khi worker chết.

> [!WARNING]
> Lease hết hạn không dừng process cũ. Nếu worker còn chạy sau khi TTL hết, worker mới có thể lấy lock và hai process vẫn cùng tạo side effect; correctness quan trọng phải có fencing/version/unique constraint hoặc idempotency ở downstream.

## Khi dùng

Dùng để giảm xử lý đồng thời trên cùng resource như invoice, webhook hoặc rebuild projection. Chọn TTL dài hơn thời gian xử lý bình thường nhưng ngắn hơn thời gian cần bảo vệ khi worker chết.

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
