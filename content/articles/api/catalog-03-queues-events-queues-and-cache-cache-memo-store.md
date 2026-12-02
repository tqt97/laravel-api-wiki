---
id: catalog-03-queues-events-queues-and-cache-cache-memo-store
title: Cache::memo($store)
summary: "Tra cứu Cache::memo($store): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, cache-memo-store]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Cache::memo($store)

## Bản chất

`Cache::memo($store)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Rate-limited job / Cache read/write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$cache = Cache::memo('redis');

$first = $cache->get('tenant:'.$tenantId.':plan');
$second = $cache->get('tenant:'.$tenantId.':plan');
// Output: lần đọc đầu có thể gọi backing store; lần đọc sau dùng memo trong cùng execution scope.
```

**Bản chất.** `memo()` bọc cache repository bằng lớp memoization trong request/job hiện tại. Nó giảm round-trip lặp lại trong cùng process nhưng không chia sẻ memory giữa request và không tự giải quyết cache miss đồng thời.

**Khi dùng.** Dùng khi một use case đọc cùng key nhiều lần qua nhiều service và muốn giữ một nguồn cache nhất quán trong execution scope. Chọn store backing rõ ràng; không dùng memo như nơi lưu state cần tồn tại qua request.

> [!NOTE]
> Khi kiểm tra, hai lần đọc cùng key trong một execution scope chỉ chạm backing store một lần, nhưng request/job scope mới phải đọc lại; `forget()` phải làm mất memoized value. Nếu state có thể thay đổi giữa hai lần đọc, memoization có thể trả snapshot cũ có chủ đích.

## Khi dùng

Dùng khi một use case đọc cùng key nhiều lần qua nhiều service và muốn giữ một nguồn cache nhất quán trong execution scope. Chọn store backing rõ ràng; không dùng memo như nơi lưu state cần tồn tại qua request.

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
