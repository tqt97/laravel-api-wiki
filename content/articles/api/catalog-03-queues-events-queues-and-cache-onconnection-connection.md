---
id: catalog-03-queues-events-queues-and-cache-onconnection-connection
title: ->onConnection($connection)
summary: "Tra cứu ->onConnection($connection): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, onconnection-connection]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-delay-when, catalog-03-queues-events-queues-and-cache-aftercommit]
updated: 2026-12-02
---
# ->onConnection($connection)

## Bản chất

`->onConnection($connection)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
GenerateInvoicePdf::dispatch($invoiceId)->onConnection('redis-eu');
// Output: job dùng connection `redis-eu`; retry/visibility phụ thuộc cấu hình connection đó.
```

**Bản chất.** `onConnection()` chọn queue backend cho job; connection có thể khác store, visibility timeout, encryption và retry behavior.

**Khi dùng.** Chọn connection tường minh khi job cần chạy trên region/workload/priority khác mặc định. Connection name phải đến từ server-side routing policy; không nhận trực tiếp từ request vì nó có thể đổi broker, credential hoặc isolation boundary.

> [!NOTE]
> Khi kiểm tra, job xuất hiện trên connection đã chọn và worker cùng connection nhận được nó; `retry_after` phải lớn hơn thời gian xử lý tối đa. Sai connection thường biểu hiện như job “đã dispatch” nhưng không bao giờ được worker hiện tại nhận.

## Khi dùng

Chọn connection tường minh khi job cần chạy trên region/workload/priority khác mặc định. Connection name phải đến từ server-side routing policy; không nhận trực tiếp từ request vì nó có thể đổi broker, credential hoặc isolation boundary.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)
- [->afterCommit()](./catalog-03-queues-events-queues-and-cache-aftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Bảng tổng quan API / Dispatch API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
