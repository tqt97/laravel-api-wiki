---
id: catalog-03-queues-events-queues-and-cache-queue-retry-batch
title: queue:retry-batch
summary: "Tra cứu queue:retry-batch: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-retry-batch]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:retry-batch

## Bản chất

`queue:retry-batch` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan queue:retry-batch 8f9d2c1a-...
# Output: chỉ các job failed thuộc batch được đưa lại vào queue; job đã thành công không chạy lại.
```

**Bản chất.** `queue:retry-batch` replay các job failed của một batch theo metadata đã lưu. Nó không reset toàn bộ batch, không hoàn tác side effect đã chạy và không biến partial failure thành transaction atomic.

**Khi dùng.** Dùng sau khi dependency outage đã được khắc phục và failed-job policy cho phép replay. Trước khi retry, kiểm tra failed reason, attempt count, delivery key và trạng thái domain để tránh gửi/ghi trùng.

> [!WARNING]
> Không retry mù một batch chứa payment, email hoặc webhook không idempotent. Lưu operator/audit context và giới hạn batch replay theo failure class, không chỉ theo UUID.

## Khi dùng

Dùng sau khi dependency outage đã được khắc phục và failed-job policy cho phép replay. Trước khi retry, kiểm tra failed reason, attempt count, delivery key và trạng thái domain để tránh gửi/ghi trùng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
