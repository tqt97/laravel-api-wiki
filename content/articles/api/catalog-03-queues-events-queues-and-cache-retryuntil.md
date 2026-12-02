---
id: catalog-03-queues-events-queues-and-cache-retryuntil
title: retryUntil()
summary: "Tra cứu retryUntil(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, retryuntil]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# retryUntil()

## Bản chất

`retryUntil()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function retryUntil(): DateTimeInterface
{
    return now()->addMinutes(15);
}
// Output: attempt sau deadline bị đánh dấu failed thay vì tiếp tục retry.
```

**Bản chất.** `retryUntil()` giới hạn cửa sổ thời gian retry, khác với `tries` là số attempt. Nó không hủy side effect đã chạy và không thay dead-letter/failure handling.

**Khi dùng.** Dùng cho lỗi dependency có thể hồi phục trong một SLA hữu hạn. Sau deadline cần failed job/reconciliation thay vì retry vô hạn.

> [!NOTE]
> Khi clock vượt `retryUntil()`, lần release tiếp theo phải chuyển job sang failed thay vì kéo dài retry window. Chọn deadline theo business expiry, không theo số attempt; failed handler/reconciliation phải biết job đã hết cửa sổ.

## Khi dùng

Dùng cho lỗi dependency có thể hồi phục trong một SLA hữu hạn. Sau deadline cần failed job/reconciliation thay vì retry vô hạn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
