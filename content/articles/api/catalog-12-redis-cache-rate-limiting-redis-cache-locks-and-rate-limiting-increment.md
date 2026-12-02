---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-increment
title: increment()
summary: "Tra cứu increment(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, increment]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# increment()

## Bản chất

`increment()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Distributed lock / Rate limiting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
RateLimiter::increment('login:'.$email, decaySeconds: 60);
// Output: hit count của key tăng theo store; caller chịu trách nhiệm quyết định quota/action.
```

**Bản chất.** `increment()` tách ghi hit khỏi admission callback. Nó hữu ích khi chỉ một số nhánh được tính hit, nhưng caller phải tự phối hợp ordering và decay.

**Khi dùng.** Dùng khi policy cần count sau một điều kiện riêng và đã có concurrency model rõ. Nếu cần admission + callback, chọn `attempt()`.

> [!WARNING]
> Không gọi `attempt()` rồi `increment()` cùng key nếu không muốn double-count. Check → action → increment thủ công có race và có thể cho vượt quota.

## Khi dùng

Dùng khi policy cần count sau một điều kiện riêng và đã có concurrency model rõ. Nếu cần admission + callback, chọn `attempt()`.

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
