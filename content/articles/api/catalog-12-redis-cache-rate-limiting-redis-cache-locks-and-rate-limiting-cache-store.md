---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store
title: Cache::store()
summary: "Tra cứu Cache::store(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, cache-store]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block]
updated: 2026-12-02
---
# Cache::store()

## Bản chất

`Cache::store()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Bảng tổng quan API / Cache store và read-through**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$cache = Cache::store('redis');
$value = $cache->get('catalog:v2:tenant:'.$tenantId);
// Output: thao tác get chạy trên Redis store đã chọn; miss trả null/default theo API.
```

**Bản chất.** `Cache::store($name)` chọn backend/connection cho các thao tác tiếp theo. Nó không health-check Redis, không biến value thành durable source of truth và không đảm bảo mọi store có atomicity/TTL precision giống nhau.

**Khi dùng.** Chọn store tường minh khi app có nhiều topology hoặc cần tách cache theo workload. Key nên có domain/tenant/version và freshness budget rõ.

> [!WARNING]
> `Cache::store('redis')` thành công ở config không chứng minh Redis đang available. Define miss/outage behavior và không cache dữ liệu private dưới key thiếu tenant/authorization scope.

## Khi dùng

Chọn store tường minh khi app có nhiều topology hoặc cần tách cache theo workload. Key nên có domain/tenant/version và freshness budget rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [remember()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember)
- [Cache::lock()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock)
- [block()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md`.
- Bài nguồn: **Redis, cache locks và rate limiting**; context: **Bảng tổng quan API / Cache store và read-through**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
