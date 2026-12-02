---
id: catalog-03-queues-events-queues-and-cache-afterresponse
title: ->afterResponse()
summary: "Tra cứu ->afterResponse(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, afterresponse]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ->afterResponse()

## Bản chất

`->afterResponse()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
GeneratePreview::dispatch($documentId)->afterResponse();
return response()->json(['accepted' => true]);
// Output: dispatch được thực hiện sau khi response kết thúc trong cùng process; không phải durable queue.
```

**Bản chất.** `afterResponse()` trì hoãn công việc nhỏ sau HTTP response, nhưng vẫn phụ thuộc process PHP hiện tại và không có semantics retry/durability như queue worker.

**Khi dùng.** Dùng cho telemetry hoặc công việc nhẹ không critical. Email, payment, indexing và mọi delivery bắt buộc nên dispatch vào queue thật.

> [!NOTE]
> `afterResponse()` không tạo durable job: PHP-FPM/container bị kill ngay sau response thì callback có thể mất dù HTTP trả `200`. Chỉ dùng cho telemetry/cache hint không critical; mọi side effect bắt buộc phải enqueue vào queue backend.

## Khi dùng

Dùng cho telemetry hoặc công việc nhẹ không critical. Email, payment, indexing và mọi delivery bắt buộc nên dispatch vào queue thật.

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
