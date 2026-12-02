---
id: catalog-03-queues-events-queues-and-cache-cache-remember-key-ttl-callback
title: Cache::remember($key, $ttl, $callback)
summary: "Tra cứu Cache::remember($key, $ttl, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-remember-key-ttl-callback]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::remember($key, $ttl, $callback)

## Bản chất

`Cache::remember($key, $ttl, $callback)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$summary = Cache::remember('dashboard:'.$tenantId, now()->addMinutes(5), function () use ($tenantId) {
    return DashboardSummary::forTenant($tenantId);
});
// Output: hit trả cached value; miss chạy callback rồi lưu value trong 5 phút.
```

**Bản chất.** `remember()` là read-through cache, nhưng nhiều request miss đồng thời vẫn có thể cùng chạy callback. Nó không biến callback thành exactly-once operation.

**Khi dùng.** Dùng cho dữ liệu có thể tính lại và callback thuần về side effect. Ghép lock/stale-while-revalidate nếu stampede là rủi ro.

> [!NOTE]
> Với 10 request cold miss cùng lúc, callback có thể chạy nhiều lần; chỉ lưu value thuần và chấp nhận recompute hoặc ghép lock. Callback throw không được để partial domain mutation bị coi là cache miss bình thường.

## Khi dùng

Dùng cho dữ liệu có thể tính lại và callback thuần về side effect. Ghép lock/stale-while-revalidate nếu stampede là rủi ro.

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
