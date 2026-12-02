---
id: catalog-03-queues-events-queues-and-cache-lock-owner
title: $lock->owner()
summary: "Tra cứu $lock->owner(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, lock-owner]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# $lock->owner()

## Bản chất

`$lock->owner()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$lock = Cache::lock('invoice:'.$invoiceId, 30);

if ($lock->get()) {
    $ownerToken = $lock->owner();
    DispatchInvoiceReconciliation::dispatch($invoiceId, $ownerToken);
}
// Output: owner token được đưa vào payload để process khác có thể quản lý đúng lease.
```

**Bản chất.** `owner()` lấy token gắn với lần acquire thành công. Token này là định danh quyền sở hữu lease, không phải business identifier và không nên bị thay bằng resource key.

**Khi dùng.** Dùng khi request chỉ claim lock rồi giao phần xử lý cho job/worker khác. Payload phải mang owner token cùng resource identity; job nhận token sẽ restore lock và release trong `finally` hoặc failure cleanup.

> [!WARNING]
> Token bị lộ cũng là quyền thao tác lock, nên không ghi log công khai. Nếu dispatch job thất bại sau khi acquire, phải có cleanup hoặc recovery để tránh giữ lease đến hết TTL.

## Khi dùng

Dùng khi request chỉ claim lock rồi giao phần xử lý cho job/worker khác. Payload phải mang owner token cùng resource identity; job nhận token sẽ restore lock và release trong `finally` hoặc failure cleanup.

## Khi không dùng

Token này là định danh quyền sở hữu lease, không phải business identifier và không nên bị thay bằng resource key. Nếu dispatch job thất bại sau khi acquire, phải có cleanup hoặc recovery để tránh giữ lease đến hết TTL.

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
