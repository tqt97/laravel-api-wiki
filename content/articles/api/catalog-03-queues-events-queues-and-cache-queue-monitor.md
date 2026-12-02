---
id: catalog-03-queues-events-queues-and-cache-queue-monitor
title: queue:monitor
summary: "Tra cứu queue:monitor: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-monitor]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:monitor

## Bản chất

`queue:monitor` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('queue:monitor redis:critical,redis:mail --max=100')
    ->everyMinute();
// Output: Laravel phát QueueBusy khi backlog vượt ngưỡng; scheduler chỉ tạo signal, không tự scale worker.
```

**Bản chất.** `queue:monitor` kiểm tra backlog theo connection/queue và phát `QueueBusy`; nó không đo trực tiếp job age, provider latency hay đảm bảo queue đã được drain.

**Khi dùng.** Dùng làm alert/metric để kích hoạt runbook scale hoặc điều tra worker. Kết hợp queue depth với oldest-job age, throughput và downstream saturation để tránh alert giả khi queue có burst ngắn.

> [!NOTE]
> Khi kiểm tra, scheduler tạo cảnh báo khi pending size vượt threshold trên đúng connection/queue; scheduler dừng hoặc sai queue phải tạo tín hiệu vận hành riêng. `QueueBusy` chỉ nên ghi metric/metadata không chứa payload hoặc PII, không phải bằng chứng job thất bại.

## Khi dùng

Dùng làm alert/metric để kích hoạt runbook scale hoặc điều tra worker. Kết hợp queue depth với oldest-job age, throughput và downstream saturation để tránh alert giả khi queue có burst ngắn.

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
