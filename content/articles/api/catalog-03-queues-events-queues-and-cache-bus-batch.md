---
id: catalog-03-queues-events-queues-and-cache-bus-batch
title: Bus::batch([...])
summary: "Tra cứu Bus::batch([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, bus-batch]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# Bus::batch([...])

## Bản chất

`Bus::batch([...])` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Bảng tổng quan API / Dispatch API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$batch = Bus::batch([
    new RebuildInvoiceProjection($invoiceId),
    new RebuildInvoiceSearchDocument($invoiceId),
])
    ->name('invoice-rebuild:'.$invoiceId)
    ->allowFailures()
    ->dispatch();
// Output: một batch có aggregate progress/status; các job trong batch có thể chạy song song.
```

**Bản chất.** `Bus::batch()` tạo metadata và điều phối nhiều job độc lập, khác `chain()` ở chỗ không mặc định tuần tự. `allowFailures()` thay đổi điều kiện hoàn tất; nó không biến job lỗi thành thành công.

**Khi dùng.** Dùng cho fan-out, progress UI hoặc workflow cần biết tổng số job đã hoàn tất/thất bại. Persist domain state riêng nếu cần resume từng bước, bởi batch metadata có retention và pruning policy.

> [!WARNING]
> Callback `then/catch/finally` cũng là queued work và có thể chạy trễ/retry. Không đặt mutation không idempotent vào callback mà không có delivery record; test cancelled, partial failure, pruning và retry-batch.

| API | Đối tượng/kết quả | Khi nào dùng |
| --- | --- | --- |
| `Job::dispatch(...)->onQueue($name)` | PendingDispatch | Chọn queue cụ thể cho lần dispatch |
| `->onConnection($connection)` | PendingDispatch | Chọn backend connection |
| `->delay($when)` | PendingDispatch | Trì hoãn khả dụng; backend có giới hạn delay riêng |
| `->afterCommit()` | PendingDispatch | Đợi transaction hiện hành commit rồi mới enqueue |
| `->beforeCommit()` | PendingDispatch | Override cấu hình after-commit connection khi nghiệp vụ cần trước commit |
| `->afterResponse()` | PendingDispatch | Chạy dispatch sau response trong process; không phải queue durability/retry |
| `Job::dispatchIf($condition, ...)` / `dispatchUnless` | PendingDispatch hoặc null tùy nhánh | Dispatch có điều kiện |
| `Bus::chain([...])` | Pending chain | Job sau chỉ chạy khi job trước thành công theo semantics chain |
| `Bus::batch([...])` | Batch | Theo dõi nhiều job, callback success/failure/cancel |
| `Queue::route(Job::class, connection:, queue:)` | Cấu hình default routing Laravel 13 | Định tuyến mặc định theo class; dispatch có thể override |
| `->onGroup($group)` (SQS FIFO) | Chọn message group | Tuần tự trong group, song song giữa group; group nóng giới hạn throughput |

`afterCommit` giải quyết job đọc dữ liệu chưa commit; không đóng khoảng hở process chết sau DB commit trước broker publish. Cần delivery intent bền vững thì dùng outbox. `afterResponse` vẫn phụ thuộc process HTTP và phù hợp công việc nhỏ không cần độ tin cậy queue.

```php
Bus::chain([
    new GenerateInvoicePdf($invoiceId),
    new SendInvoiceEmail($invoiceId),
])->onQueue('invoices')->dispatch();

$batch = Bus::batch($jobs)
    ->name('rebuild-report:'.$reportId)
    ->allowFailures()
    ->dispatch();
// Output: chain chạy tuần tự; batch theo dõi aggregate progress và cho phép các job độc lập chạy song song.
```

Chain dừng theo failure semantics của job trước; batch theo dõi từng job và callback aggregate. Nếu job chain cần cùng database invariant, queue chain không thay transaction; thiết kế trạng thái/recovery và test failed/cancelled paths.

## Khi dùng

Dùng cho fan-out, progress UI hoặc workflow cần biết tổng số job đã hoàn tất/thất bại. Persist domain state riêng nếu cần resume từng bước, bởi batch metadata có retention và pruning policy.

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
