---
id: catalog-03-queues-events-queues-and-cache-queue-resume-all
title: queue:resume --all
summary: "Tra cứu queue:resume --all: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-resume-all]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:resume --all

## Bản chất

`queue:resume --all` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **SQS payload overflow và FIFO group / Gộp queued listener bằng debounce**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan queue:pause --all
php artisan queue:resume --all
# Output: queue mới không được lấy tiếp trong thời gian pause; job đang chạy không bị hủy.
```

**Bản chất.** Pause/resume thay đổi trạng thái nhận job của queue; nó không drain producer, không rollback job in-flight và không tự khởi động lại worker. `--all` mở rộng phạm vi lên mọi connection/queue mà command hỗ trợ.

**Khi dùng.** Dùng trước schema change hoặc incident containment khi cần ngăn worker nhận thêm job. Ghi audit người thực hiện, queue/connection bị ảnh hưởng và kế hoạch resume; nếu cần drain, phải có runbook riêng.

> [!WARNING]
> Pause không phải “đóng băng an toàn”: producer vẫn có thể tiếp tục enqueue và queue age tăng. Test quyền ops, resume khi deploy thất bại và xử lý job đang chạy trước khi dùng trong production.

Laravel 13 hỗ trợ pause/resume mọi connection và queue bằng `--all`; sự kiện `QueuesPaused`/`QueuesResumed` có thể dùng cho metric/audit. Pause không hủy job đang chạy; trước deploy/schema change phải xác định producer, job in-flight và quy trình resume.

## Khi dùng

Dùng trước schema change hoặc incident containment khi cần ngăn worker nhận thêm job. Ghi audit người thực hiện, queue/connection bị ảnh hưởng và kế hoạch resume; nếu cần drain, phải có runbook riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **SQS payload overflow và FIFO group / Gộp queued listener bằng debounce**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
