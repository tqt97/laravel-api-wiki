---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-availablein
title: availableIn()
summary: "Tra cứu availableIn(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, availablein]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# availableIn()

## Bản chất

`availableIn()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Distributed lock / Rate limiting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$retryAfter = RateLimiter::availableIn($key);
return response()->json(['message' => 'Try later'], 429)
    ->header('Retry-After', (string) $retryAfter);
// Output: số giây limiter ước tính còn chờ trước khi retry được phép.
```

**Bản chất.** `availableIn()` đọc thời gian còn lại của limiter window/key. Đây là retry hint, không phải cam kết chính xác tuyệt đối nếu clock/store/window thay đổi.

**Khi dùng.** Dùng để tạo `Retry-After` và thông tin client; vẫn phải xử lý key đã clear/missing hoặc value âm theo adapter contract.

> [!NOTE]
> Test boundary 0, key missing và nhiều request đồng thời. Không dùng số giây này làm business deadline hoặc lịch đảm bảo.

## Khi dùng

Dùng để tạo `Retry-After` và thông tin client; vẫn phải xử lý key đã clear/missing hoặc value âm theo adapter contract.

## Khi không dùng

Không dùng số giây này làm business deadline hoặc lịch đảm bảo.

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
