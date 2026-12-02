---
id: catalog-03-queues-events-queues-and-cache-queue-prune-failed
title: queue:prune-failed
summary: "Tra cứu queue:prune-failed: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-prune-failed]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:prune-failed

## Bản chất

`queue:prune-failed` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan queue:prune-failed --hours=720
# Output: failed-job records cũ hơn khoảng retention bị xóa; payload/exception dùng cho điều tra có thể không còn trong Laravel.
```

**Bản chất.** `queue:prune-failed` dọn failed-job storage theo tuổi record. Nó không retry, không xóa delivery record bên ngoài và không bảo đảm payload đã được redacted trước khi retention.

**Khi dùng.** Chọn retention dựa trên SLA xử lý incident, compliance và khả năng replay; export metadata an toàn trước prune nếu cần điều tra dài hơn. Không log raw secret/PII chỉ để giữ được context khi record bị xóa.

> [!WARNING]
> Đừng đặt retention ngắn hơn thời gian triage/reconciliation. Khi failed payload chứa credential hoặc PII, ưu tiên redaction/encryption và policy xóa rõ ràng thay vì giữ vô thời hạn.

Queue được đọc theo thứ tự ưu tiên trong `--queue=high,default`; queue `high` luôn có việc có thể làm queue sau bị đói. Tách worker pool theo queue/SLO, theo dõi cả độ sâu lẫn tuổi job lâu nhất, và đặt concurrency theo giới hạn downstream thay vì chỉ tăng worker.

Batch dùng database cần retention đủ cho điều tra/replay; khi dùng Horizon, thao tác clear queue bằng `horizon:clear` theo topology Horizon thay vì `queue:clear`.

Trên Laravel 13, `QueueBusy::$connectionName` thay cho `$connection`; `JobAttempted::$exception` chứa exception hoặc `null` thay cho cờ boolean `$exceptionOccurred`. Nếu listener/telemetry đọc các event này, cập nhật property khi nâng version.

Failed-job metadata và batch metadata phải có retention/PII policy riêng; replay sau crash có thể lặp side effect đã xảy ra trước ACK, vì vậy delivery record/idempotency phải tồn tại lâu hơn queue metadata khi nghiệp vụ yêu cầu.

## Khi dùng

Chọn retention dựa trên SLA xử lý incident, compliance và khả năng replay; export metadata an toàn trước prune nếu cần điều tra dài hơn. Không log raw secret/PII chỉ để giữ được context khi record bị xóa.

## Khi không dùng

> [!WARNING] > Đừng đặt retention ngắn hơn thời gian triage/reconciliation.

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
