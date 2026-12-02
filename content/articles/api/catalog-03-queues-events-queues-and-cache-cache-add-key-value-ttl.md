---
id: catalog-03-queues-events-queues-and-cache-cache-add-key-value-ttl
title: Cache::add($key, $value, $ttl)
summary: "Tra cứu Cache::add($key, $value, $ttl): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-add-key-value-ttl]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::add($key, $value, $ttl)

## Bản chất

`Cache::add($key, $value, $ttl)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$claimed = Cache::add('inbox:'.$messageId, true, now()->addMinutes(10));
// Output: true nếu key chưa tồn tại và value được lưu; false nếu key đã có.
```

**Bản chất.** `add()` là insert-if-absent theo contract của cache store; nó hữu ích cho claim đơn giản nhưng không cung cấp owner/token như `Cache::lock()`.

**Khi dùng.** Dùng cho dedupe nhẹ hoặc marker có TTL. Critical correctness vẫn cần unique constraint/conditional write ở database.

> [!NOTE]
> Hai worker `add()` cùng key chỉ nên có một `true` trên store hỗ trợ atomic insert-if-absent; `false` nghĩa key đã tồn tại, không biết owner/processing status. Dùng TTL ngắn cho marker và lock/DB constraint nếu cần ownership.

## Khi dùng

Dùng cho dedupe nhẹ hoặc marker có TTL. Critical correctness vẫn cần unique constraint/conditional write ở database.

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
