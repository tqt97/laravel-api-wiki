---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-clear
title: clear()
summary: "Tra cứu clear(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, clear]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# clear()

## Bản chất

`clear()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Distributed lock / Rate limiting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
RateLimiter::clear('login:'.$email);
// Output: hit count của đúng key được reset; job/login request đang chạy không bị hủy.
```

**Bản chất.** `clear()` xóa limiter state cho key. Nó không revoke token, cancel queue job, release distributed lock hoặc reset key khác cùng actor.

**Khi dùng.** Dùng sau state transition được authorize, ví dụ login thành công, với namespace key chính xác.

> [!NOTE]
> Audit ai được phép clear và test cross-tenant key collision. Clear nhầm key có thể mở quota cho actor khác nếu namespace không đủ dimension.

## Khi dùng

Dùng sau state transition được authorize, ví dụ login thành công, với namespace key chính xác.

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
