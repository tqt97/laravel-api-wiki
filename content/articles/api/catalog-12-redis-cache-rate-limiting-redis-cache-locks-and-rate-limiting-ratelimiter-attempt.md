---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-ratelimiter-attempt
title: RateLimiter::attempt()
summary: "Tra cứu RateLimiter::attempt(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, ratelimiter-attempt]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# RateLimiter::attempt()

## Bản chất

`RateLimiter::attempt()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Distributed lock / Rate limiting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$key = 'export:tenant:'.$tenantId.':user:'.$userId;
$accepted = RateLimiter::attempt(
    $key,
    2,
    fn () => ExportOrder::dispatch($tenantId, $userId),
);

// Output: true khi admission còn quota và callback được gọi; false khi vượt quota.
```

**Bản chất.** `attempt()` kết hợp quota check với callback admission. Return cho biết callback được phép/chạy theo limiter contract, không phải job đã hoàn tất hoặc export đã thành công.

**Khi dùng.** Key theo actor + action + tenant/IP theo threat model; trả 429 với `Retry-After`/`availableIn()` khi false.

> [!IMPORTANT]
> Client retry hoặc worker retry có thể lặp callback/dispatch. Rate limit không phải deduplication; side effect phải idempotent và queue job phải có duplicate policy.

## Khi dùng

Key theo actor + action + tenant/IP theo threat model; trả 429 với `Retry-After`/`availableIn()` khi false.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Cache::store()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store)
- [remember()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember)
- [Cache::lock()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md`.
- Bài nguồn: **Redis, cache locks và rate limiting**; context: **Distributed lock / Rate limiting**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
