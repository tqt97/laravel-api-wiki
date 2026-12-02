---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-toomanyattempts
title: tooManyAttempts()
summary: "Tra cứu tooManyAttempts(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, toomanyattempts]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock]
updated: 2026-12-02
---
# tooManyAttempts()

## Bản chất

`tooManyAttempts()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Distributed lock / Rate limiting**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (RateLimiter::tooManyAttempts($key, 2)) {
    return response()->json(['message' => 'Try later'], 429);
}
// Output: true khi limiter state cho biết quota đã vượt; API này không tự increment.
```

**Bản chất.** `tooManyAttempts()` chỉ đọc trạng thái quota. Dùng check riêng rồi tự action/increment có race window giữa các request cạnh tranh.

**Khi dùng.** Dùng cho custom response/observability khi flow không cần `attempt()` hoặc khi increment thuộc policy riêng.

> [!WARNING]
> Không coi `tooManyAttempts() === false` là reservation slot. Nếu admission phải atomic với callback, ưu tiên `attempt()` và test concurrent requests trên store production.

## Khi dùng

Dùng cho custom response/observability khi flow không cần `attempt()` hoặc khi increment thuộc policy riêng.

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
