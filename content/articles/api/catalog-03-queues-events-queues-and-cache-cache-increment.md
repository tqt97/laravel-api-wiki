---
id: catalog-03-queues-events-queues-and-cache-cache-increment
title: Cache::increment
summary: "Tra cứu Cache::increment: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-increment]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::increment

## Bản chất

`Cache::increment` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$attempts = Cache::increment('login-attempts:'.$userId);
Cache::put('login-attempts:'.$userId, $attempts, now()->addMinutes(15));
// Output: counter tăng một đơn vị; TTL được đặt riêng sau increment nếu store không giữ TTL khi tạo key.
```

**Bản chất.** `increment()` là numeric operation phụ thuộc store; nó không tự áp TTL, không rollback khi downstream fail và không đại diện cho ledger transaction.

**Khi dùng.** Dùng cho metric, quota hint hoặc rate counter có lifecycle rõ. Với số dư/ledger, ghi database transaction thay vì cache counter.

> [!NOTE]
> Hai worker tăng đồng thời có thể cho counter atomic theo store nhưng vẫn không tạo audit trail hay business invariant. Đặt TTL ngay sau khi tạo key và chấp nhận race/loss nếu counter chỉ là telemetry.

## Khi dùng

Dùng cho metric, quota hint hoặc rate counter có lifecycle rõ. Với số dư/ledger, ghi database transaction thay vì cache counter.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
