---
id: catalog-03-queues-events-queues-and-cache-cache-decrement
title: Cache::decrement
summary: "Tra cứu Cache::decrement: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-decrement]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::decrement

## Bản chất

`Cache::decrement` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$remaining = Cache::decrement('quota:'.$tenantId.':remaining);
// Output: counter giảm một đơn vị; giá trị âm/underflow phải được xử lý theo policy của store và domain.
```

**Bản chất.** `decrement()` giảm numeric value hiện tại; nó không tự ngăn giá trị xuống dưới zero và không phải cơ chế reserve/consume có rollback.

**Khi dùng.** Dùng cho hint/quota đơn giản khi underflow chấp nhận được hoặc đã có conditional check khác. Với quota cần chính xác, dùng atomic Lua/transactional DB hoặc rate limiter có contract rõ.

> [!WARNING]
> Nếu request fail sau `decrement()`, quota cache có thể bị trừ vĩnh viễn; đừng dùng nó làm nguồn sự thật cho inventory, balance hoặc entitlement. Ghi reconciliation khi counter lệch source.

## Khi dùng

Dùng cho hint/quota đơn giản khi underflow chấp nhận được hoặc đã có conditional check khác. Với quota cần chính xác, dùng atomic Lua/transactional DB hoặc rate limiter có contract rõ.

## Khi không dùng

> [!WARNING] > Nếu request fail sau `decrement()`, quota cache có thể bị trừ vĩnh viễn; đừng dùng nó làm nguồn sự thật cho inventory, balance hoặc entitlement.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Rate-limited job / Cache read/write**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
