---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember
title: remember()
summary: "Tra cứu remember(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, remember]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block]
updated: 2026-12-02
---
# remember()

## Bản chất

`remember()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Bảng tổng quan API / Cache store và read-through**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$value = Cache::store('redis')->remember(
    'catalog:v2:tenant:'.$tenantId,
    now()->addMinutes(5),
    fn () => $repository->loadForTenant($tenantId),
);
// Output: hit trả value đã lưu; miss gọi callback rồi ghi value theo TTL.
```

**Bản chất.** `remember()` là read-through convenience flow: lookup, callback khi miss và put value. Nó không tự giải quyết cache stampede, stale-while-revalidate, invalidation hoặc exception policy.

**Khi dùng.** Dùng cho dữ liệu read-only/read-through có freshness budget và key scope rõ. Callback nên thuần/idempotent, không gửi email hay mutate business state.

> [!IMPORTANT]
> Nhiều worker cùng miss có thể cùng chạy callback. Với computation đắt, dùng lock/coalescing riêng; không cache fallback/error như dữ liệu authoritative nếu caller không phân biệt được.

## Khi dùng

Dùng cho dữ liệu read-only/read-through có freshness budget và key scope rõ. Callback nên thuần/idempotent, không gửi email hay mutate business state.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Cache::store()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store)
- [Cache::lock()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock)
- [block()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md`.
- Bài nguồn: **Redis, cache locks và rate limiting**; context: **Bảng tổng quan API / Cache store và read-through**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
