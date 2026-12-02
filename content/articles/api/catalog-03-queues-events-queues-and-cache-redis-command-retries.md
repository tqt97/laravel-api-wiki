---
id: catalog-03-queues-events-queues-and-cache-redis-command-retries
title: REDIS_COMMAND_RETRIES
summary: "Tra cứu REDIS_COMMAND_RETRIES: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, redis-command-retries]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# REDIS_COMMAND_RETRIES

## Bản chất

`REDIS_COMMAND_RETRIES` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Gộp queued listener bằng debounce / Tạm lỗi kết nối Redis**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```dotenv
REDIS_COMMAND_RETRIES=2
# Output: client được phép retry trong giới hạn cấu hình; không biến command ghi thành exactly-once.
```

```php
$value = Redis::get('feature:'.$tenantId);
// Output: PhpRedis có thể retry lệnh an toàn theo số lần cấu hình khi connection tạm thời lỗi.
```

**Bản chất.** `REDIS_COMMAND_RETRIES` điều chỉnh retry cho nhóm Redis command mà client/framework xem là an toàn; reconnect không cho biết command ghi đã chạy hay chưa nếu response bị mất.

**Khi dùng.** Chỉ tăng retry khi tổng retry budget vẫn nằm trong request/job deadline và command có semantics idempotent. Theo dõi retry count để phân biệt dependency chậm với application error.

> [!WARNING]
> Không áp dụng máy móc cho `INCR`, `LPUSH` hoặc workflow nhiều bước: Redis có thể đã thực thi trước khi client mất response, retry sẽ nhân đôi side effect. Dùng idempotency key hoặc transaction/protocol phù hợp.

PhpRedis có thể reconnect và retry một nhóm command an toàn; tổng retry budget vẫn phải ngắn hơn request/job deadline. Reconnect không thay circuit breaker, failover handling hoặc idempotency của command ghi.

## Khi dùng

Chỉ tăng retry khi tổng retry budget vẫn nằm trong request/job deadline và command có semantics idempotent. Theo dõi retry count để phân biệt dependency chậm với application error.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Gộp queued listener bằng debounce / Tạm lỗi kết nối Redis**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
