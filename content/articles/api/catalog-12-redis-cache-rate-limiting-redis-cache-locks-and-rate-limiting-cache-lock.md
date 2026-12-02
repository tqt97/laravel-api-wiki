---
id: catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-lock
title: Cache::lock()
summary: "Tra cứu Cache::lock(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Redis & Cache
language: PHP
source: Laravel Framework 13.x / api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, redis-cache-rate-limiting, cache-lock]
related: [catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember, catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block]
updated: 2026-12-02
---
# Cache::lock()

## Bản chất

`Cache::lock()` là API được tách riêng từ bài **Redis, cache locks và rate limiting**. Context nguồn: **Cache store và read-through / Distributed lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$lock = Cache::lock('orders:'.$orderId, 10);

if ($lock->get()) {
    try {
        $this->rebuildOrder($orderId);
    } finally {
        $lock->release();
    }
} else {
    // Output nhánh contention: không chạy critical section; caller chọn 409/enqueue/retry.
}
// Output: khi acquire, owner token hợp lệ; lock tự hết hạn sau TTL nếu process chết.
```

**Bản chất.** `Cache::lock($name, $seconds)` tạo distributed lock có owner token và TTL. `get()` không chờ; chỉ owner hiện tại mới được release đúng lock.

**Khi dùng.** Dùng để coalesce work hoặc bảo vệ critical section ngắn. TTL phải phản ánh worst-case ownership; work lâu cần fencing/lease strategy hoặc checkpoint.

> [!WARNING]
> Lock không thay unique index, transaction hoặc idempotency. Nếu process chết sau side effect và trước release, lần chạy sau vẫn cần detect/reconcile; TTL hết hạn có thể cho overlap.

## Khi dùng

Dùng để coalesce work hoặc bảo vệ critical section ngắn. TTL phải phản ánh worst-case ownership; work lâu cần fencing/lease strategy hoặc checkpoint.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Cache::store()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-cache-store)
- [remember()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-remember)
- [block()](./catalog-12-redis-cache-rate-limiting-redis-cache-locks-and-rate-limiting-block)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/12-redis-cache-rate-limiting/redis-cache-locks-and-rate-limiting.md`.
- Bài nguồn: **Redis, cache locks và rate limiting**; context: **Cache store và read-through / Distributed lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
