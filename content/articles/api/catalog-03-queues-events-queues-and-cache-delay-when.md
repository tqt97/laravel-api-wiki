---
id: catalog-03-queues-events-queues-and-cache-delay-when
title: ->delay($when)
summary: "Tra cứu ->delay($when): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, delay-when]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-aftercommit]
updated: 2026-12-02
---
# ->delay($when)

## Bản chất

`->delay($when)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
SendInvoiceEmail::dispatch($invoiceId)->delay(now()->addMinutes(10));
// Output: job chưa khả dụng trước thời điểm delay; delay không phải deadline hoặc retry schedule.
```

**Bản chất.** `delay()` đặt thời điểm job trở nên khả dụng trong queue backend; worker clock/backend precision có thể làm thời điểm thực tế lệch nhẹ.

**Khi dùng.** Dùng cho reminder hoặc backoff nghiệp vụ cố định. Nếu cần retry theo lỗi, dùng `backoff()`/failure policy; nếu cần đảm bảo thực thi sau một thời điểm, ghi delivery intent bền vững.

> [!NOTE]
> Nếu clock worker lệch hoặc broker precision làm job khả dụng muộn, đó vẫn là delay semantics chứ không phải deadline violation. `delay()` không chống duplicate, không bù broker outage và không thay `retryUntil()`; reminder quan trọng cần persisted intent.

## Khi dùng

Dùng cho reminder hoặc backoff nghiệp vụ cố định. Nếu cần retry theo lỗi, dùng `backoff()`/failure policy; nếu cần đảm bảo thực thi sau một thời điểm, ghi delivery intent bền vững.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->afterCommit()](./catalog-03-queues-events-queues-and-cache-aftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Bảng tổng quan API / Dispatch API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
