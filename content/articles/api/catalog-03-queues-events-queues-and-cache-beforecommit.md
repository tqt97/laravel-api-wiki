---
id: catalog-03-queues-events-queues-and-cache-beforecommit
title: ->beforeCommit()
summary: "Tra cứu ->beforeCommit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, beforecommit]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# ->beforeCommit()

## Bản chất

`->beforeCommit()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($invoiceId): void {
    NotifyAccounting::dispatch($invoiceId)->beforeCommit();
    Invoice::query()->whereKey($invoiceId)->update(['status' => 'paid']);
});
// Output: job có thể được enqueue trước commit; worker có thể thấy dữ liệu cũ hoặc transaction rollback sau đó.
```

**Bản chất.** `beforeCommit()` ưu tiên enqueue trước khi transaction hoàn tất. Đây là trade-off latency versus read-after-commit consistency.

**Khi dùng.** Chỉ dùng khi job không phụ thuộc dữ liệu transaction hoặc có thể tự retry/reconcile. Không dùng cho projection/email cần phản ánh trạng thái commit cuối cùng.

> [!WARNING]
> Với transaction rollback, job đã enqueue vẫn có thể chạy trên record chưa tồn tại hoặc state cũ; đó là hậu quả chủ ý của `beforeCommit()`. Chỉ chọn khi handler tự chịu được missing/stale state và có reconcile, không dùng cho email/projection phụ thuộc commit cuối.

## Khi dùng

Chỉ dùng khi job không phụ thuộc dữ liệu transaction hoặc có thể tự retry/reconcile. Không dùng cho projection/email cần phản ánh trạng thái commit cuối cùng.

## Khi không dùng

Chỉ chọn khi handler tự chịu được missing/stale state và có reconcile, không dùng cho email/projection phụ thuộc commit cuối.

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
