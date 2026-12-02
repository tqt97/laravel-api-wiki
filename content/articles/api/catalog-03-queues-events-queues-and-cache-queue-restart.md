---
id: catalog-03-queues-events-queues-and-cache-queue-restart
title: queue:restart
summary: "Tra cứu queue:restart: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queue-restart]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# queue:restart

## Bản chất

`queue:restart` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Atomic lock và concurrency limiter / Worker lifecycle, backlog và failure recovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan queue:restart
# Output: worker đang chạy thoát mềm sau job hiện tại; Supervisor/Kubernetes phải start process mới.
```

**Bản chất.** `queue:restart` phát tín hiệu restart thông qua cache; worker không bị kill giữa job mà thoát sau khi hoàn tất vòng hiện tại. Lệnh không tự đảm bảo process manager đã khởi động worker mới.

**Khi dùng.** Chạy sau deploy để worker nạp code/config mới, đồng thời kiểm tra rollout thay thế process. Với Horizon, dùng lifecycle command của Horizon theo topology thay vì trộn lẫn với `queue:work`.

> [!WARNING]
> Nếu cache store không dùng chung hoặc worker không có quyền đọc restart signal, lệnh có thể “thành công” nhưng process cũ vẫn chạy. Ghi nhận worker generation/version để xác minh rollout thực tế.

## Khi dùng

Chạy sau deploy để worker nạp code/config mới, đồng thời kiểm tra rollout thay thế process. Với Horizon, dùng lifecycle command của Horizon theo topology thay vì trộn lẫn với `queue:work`.

## Khi không dùng

> [!WARNING] > Nếu cache store không dùng chung hoặc worker không có quyền đọc restart signal, lệnh có thể “thành công” nhưng process cũ vẫn chạy.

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
