---
id: catalog-03-queues-events-queues-and-cache-cache-restorelock-key-owner
title: Cache::restoreLock($key, $owner)
summary: "Tra cứu Cache::restoreLock($key, $owner): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-restorelock-key-owner]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::restoreLock($key, $owner)

## Bản chất

`Cache::restoreLock($key, $owner)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function handle(): void
{
    $lock = Cache::restoreLock('invoice:'.$this->invoiceId, $this->ownerToken);

    try {
        $this->reconcileInvoice();
    } finally {
        $lock->release();
    }
}
// Output: job dùng owner token đã chuyển giao để release đúng lock đã acquire.
```

**Bản chất.** `restoreLock()` dựng lại lock handle bằng owner token từ process khác; nó không acquire một lock mới. Nếu token không còn hợp lệ hoặc lease đã hết hạn, release không thể biến operation đã chạy thành exclusive.

**Khi dùng.** Dùng cho workflow claim ở request rồi xử lý ở queue worker, khi resource identity và owner token được truyền cùng nhau. Đặt failure cleanup và TTL đủ dài cho khoảng chờ giữa hai process.

> [!WARNING]
> Khi kiểm tra, chỉ token owner hợp lệ mới restore được lock, còn key giống nhau nhưng token khác phải bị từ chối; job đến trễ sau lease expiry không được xem là owner hiện tại. Với operation quan trọng, DB version/conditional update vẫn phải là hàng rào correctness.

## Khi dùng

Dùng cho workflow claim ở request rồi xử lý ở queue worker, khi resource identity và owner token được truyền cùng nhau. Đặt failure cleanup và TTL đủ dài cho khoảng chờ giữa hai process.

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
