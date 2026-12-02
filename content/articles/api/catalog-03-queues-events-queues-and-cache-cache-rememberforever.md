---
id: catalog-03-queues-events-queues-and-cache-cache-rememberforever
title: Cache::rememberForever()
summary: "Tra cứu Cache::rememberForever(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-rememberforever]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::rememberForever()

## Bản chất

`Cache::rememberForever()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$plan = Cache::rememberForever('plan:'.$accountId, fn () => $planRepository->current($accountId));
// Output: value được giữ cho tới khi key bị forget/flush hoặc store tự loại bỏ.
```

**Bản chất.** `rememberForever()` bỏ TTL ở tầng Laravel; nó không đảm bảo value tồn tại vĩnh viễn và dễ giữ dữ liệu stale nếu không có invalidation.

**Khi dùng.** Dùng cho metadata versioned hoặc catalog có invalidation chủ động. Không dùng cho permission/plan cần đổi ngay nếu không có versioned key hoặc explicit forget.

> [!NOTE]
> Khi catalog đổi giá nhưng key `rememberForever()` không bị invalidate/version hóa, request sau vẫn đọc giá cũ không giới hạn TTL. Dùng versioned key hoặc explicit forget; “forever” chỉ bỏ TTL của Laravel, không phải freshness/durability.

## Khi dùng

Dùng cho metadata versioned hoặc catalog có invalidation chủ động. Không dùng cho permission/plan cần đổi ngay nếu không có versioned key hoặc explicit forget.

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
