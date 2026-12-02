---
id: catalog-03-queues-events-queues-and-cache-cache-flexible-key-fresh-stale-callback
title: Cache::flexible($key, [$fresh, $stale], $callback)
summary: "Tra cứu Cache::flexible($key, [$fresh, $stale], $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-flexible-key-fresh-stale-callback]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::flexible($key, [$fresh, $stale], $callback)

## Bản chất

`Cache::flexible($key, [$fresh, $stale], $callback)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$summary = Cache::flexible('dashboard:'.$tenantId, [30, 180], function () use ($tenantId) {
    return DashboardSummary::forTenant($tenantId);
});
// Output: fresh trả ngay; stale có thể trả value cũ và defer refresh; quá stale thì tính lại đồng bộ.
```

**Bản chất.** `flexible()` là stale-while-revalidate: fresh window ưu tiên freshness, stale window ưu tiên latency. Callback refresh deferred không phải durable queue.

**Khi dùng.** Dùng cho dashboard/search facets chịu được stale. Không dùng cho permission, balance, stock hoặc state cần exact freshness.

> [!NOTE]
> Khi kiểm tra, fresh trả ngay value mới, stale trả value cũ và lên lịch refresh, expired chạy callback đồng bộ; callback exception không được biến thành value hợp lệ. Callback chỉ nên tạo value thuần, không gửi mail/charge hoặc mutate domain state.

## Khi dùng

Dùng cho dashboard/search facets chịu được stale. Không dùng cho permission, balance, stock hoặc state cần exact freshness.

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
