---
id: catalog-03-queues-events-queues-and-cache-aftercommit-2
title: afterCommit()
summary: "Tra cứu afterCommit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, aftercommit]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# afterCommit()

## Bản chất

`afterCommit()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Tạm lỗi kết nối Redis / Event sau commit**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($order): void {
    $order->markPaid();

    ProcessPaymentReceipt::dispatch($order->id)->afterCommit();
});

// Output: job chỉ được enqueue sau commit; rollback thì job không được enqueue.
```

**Bản chất.** Event có thể implement `ShouldDispatchAfterCommit`; queued listeners/jobs có cấu hình `after_commit` hoặc gọi `afterCommit()`. Nếu transaction rollback, event/job đợi commit có thể bị loại bỏ.

**Khi dùng.** Dùng khi job đọc dữ liệu vừa ghi trong transaction. Nếu cần không mất intent khi process chết sau commit, ghi outbox row trong cùng transaction thay vì chỉ dựa vào `afterCommit()`.

> [!NOTE]
> `afterCommit()` chỉ mở dispatch sau commit; process có thể chết trong khoảng DB đã commit nhưng broker chưa nhận. Nếu mất intent là không chấp nhận được, ghi outbox row cùng transaction và retry publisher.

Chọn theo yêu cầu:

- Observer/handler đồng bộ: side effect ngắn, nhất quán ngay và fail cùng transaction/use case.
- Queued event sau commit: giảm latency, chấp nhận eventual consistency.
- Transactional outbox: cần lưu bền intent trong cùng transaction và publisher retry; xem workflow tin cậy.

## Khi dùng

Dùng khi job đọc dữ liệu vừa ghi trong transaction. Nếu cần không mất intent khi process chết sau commit, ghi outbox row trong cùng transaction thay vì chỉ dựa vào `afterCommit()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Tạm lỗi kết nối Redis / Event sau commit**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
