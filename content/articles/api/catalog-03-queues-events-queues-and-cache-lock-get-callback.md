---
id: catalog-03-queues-events-queues-and-cache-lock-get-callback
title: $lock->get($callback)
summary: "Tra cứu $lock->get($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, lock-get-callback]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# $lock->get($callback)

## Bản chất

`$lock->get($callback)` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$lock = Cache::lock('invoice:'.$invoiceId, 30);

$processed = $lock->get(function (): bool {
    $this->reconcileInvoice($this->invoiceId);

    return true;
});
// Output: callback trả về true khi acquire thành công; lock tự release sau callback.
```

**Bản chất.** Dạng callback kết hợp acquire, thực thi và release trong một scope. Nếu không acquire được, callback không chạy và kết quả thường là `false`; exception trong callback vẫn cần được để nổi lên để caller/worker xử lý.

**Khi dùng.** Dùng khi critical section ngắn và lifecycle lock nên được đóng gói. Nó giảm rủi ro quên `release()`, nhưng không biến side effect thành transaction nguyên tử.

> [!NOTE]
> Không gọi API bên ngoài với thời gian không giới hạn trong callback. Đặt timeout cho I/O và kiểm tra TTL đủ dài; nếu operation có thể kéo dài, dùng fencing hoặc thiết kế retry/reconciliation thay vì tăng TTL vô hạn.

## Khi dùng

Dùng khi critical section ngắn và lifecycle lock nên được đóng gói. Nó giảm rủi ro quên `release()`, nhưng không biến side effect thành transaction nguyên tử.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Prefix, tags và invalidation / Atomic lock và concurrency limiter**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
