---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block
title: block()
summary: "Tra cứu block(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, block]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# block()

## Bản chất

`block()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Cache store và read-through / Distributed lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Cache::lock('reports:'.$reportId, 30)->block(5, function () use ($reportId): void {
    $this->generateReport($reportId);
});
// Output: callback chỉ chạy sau khi giành lock; không giành được trong 5 giây thì timeout exception.
```

**Bản chất.** `block($waitSeconds, $callback)` chờ lock trong wait budget rồi chạy callback, khác `get()` trả ngay khi contention.

**Khi dùng.** Dùng khi caller chấp nhận wait ngắn và critical section có thể hoàn tất trong TTL.

> [!NOTE]
> Không đặt wait dài trong HTTP request nếu contention kéo p95/p99. Với work nền, enqueue/retry thường rõ hơn; test timeout exception và callback không chạy khi không acquire.

## Khi dùng

Dùng khi caller chấp nhận wait ngắn và critical section có thể hoàn tất trong TTL.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Cache::store()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store)
- [remember()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember)
- [Cache::lock()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md`.
- Bài nguồn: **Redis, cache locks và rate limiting**; context: **Cache store và read-through / Distributed lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
