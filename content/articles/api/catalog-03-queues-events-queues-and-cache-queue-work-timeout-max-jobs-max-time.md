---
id: catalog-03-queues-events-queues-and-cache-queue-work-timeout-max-jobs-max-time
title: queue:work --timeout --max-jobs --max-time
summary: "Tra cứu queue:work --timeout --max-jobs --max-time: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-work-timeout-max-jobs-max-time]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:work --timeout --max-jobs --max-time

## Bản chất

`queue:work --timeout --max-jobs --max-time` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan queue:work redis --queue=critical,default \
    --timeout=55 --max-jobs=1000 --max-time=3600
# Output: worker xử lý queue theo thứ tự ưu tiên và tự recycle theo giới hạn đã đặt.
```

**Bản chất.** `queue:work` là process sống lâu; `--timeout` giới hạn thời gian một job, còn `--max-jobs`/`--max-time` giới hạn vòng đời worker. Recycle không hủy side effect đã chạy dở và process manager phải khởi động worker thay thế.

**Khi dùng.** Dùng `--timeout` nhỏ hơn `retry_after`/visibility timeout để tránh broker giao lại khi worker cũ còn bị treo. Dùng max-jobs/max-time như guardrail memory/state drift, không thay health check hoặc graceful shutdown.

> [!WARNING]
> Nếu `--timeout` lớn hơn visibility timeout, hai worker có thể cùng xử lý một job. Nếu `block_for=0`, Redis worker có thể chờ vô hạn và không nhận signal deploy; đặt termination grace period và kiểm tra worker replacement.

## Khi dùng

Dùng `--timeout` nhỏ hơn `retry_after`/visibility timeout để tránh broker giao lại khi worker cũ còn bị treo. Dùng max-jobs/max-time như guardrail memory/state drift, không thay health check hoặc graceful shutdown.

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
