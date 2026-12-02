---
id: catalog-03-queues-events-queues-and-cache-job-dispatchif-condition
title: Job::dispatchIf($condition, ...)
summary: "Tra cứu Job::dispatchIf($condition, ...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, job-dispatchif-condition]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Job::dispatchIf($condition, ...)

## Bản chất

`Job::dispatchIf($condition, ...)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$pending = RebuildSearch::dispatchIf($shouldRebuild, $productId);
// Output: condition false thì không enqueue job; condition true trả PendingDispatch.
```

**Bản chất.** `dispatchIf()` quyết định có tạo dispatch hay không; nó không phải authorization check và không tự giải thích vì sao condition false.

**Khi dùng.** Dùng cho branch đã được quyết định từ server-trusted state. Condition phải deterministic/idempotent và không lấy trực tiếp từ flag quyền do client gửi.

> [!NOTE]
> Assert cả hai nhánh: không có job khi false và đúng payload/queue khi true. Nếu cần ghi nhận lý do bỏ qua, log/metric ở application layer thay vì suy luận từ queue count.

## Khi dùng

Dùng cho branch đã được quyết định từ server-trusted state. Condition phải deterministic/idempotent và không lấy trực tiếp từ flag quyền do client gửi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Bảng tổng quan API / Dispatch API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
