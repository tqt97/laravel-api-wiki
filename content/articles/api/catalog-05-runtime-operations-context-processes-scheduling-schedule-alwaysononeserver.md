---
id: catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver
title: Schedule::alwaysOnOneServer()
summary: "Tra cứu Schedule::alwaysOnOneServer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, schedule-alwaysononeserver]
related: [catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping, catalog-05-runtime-operations-context-processes-scheduling-schedule-runinbackground]
updated: 2026-12-02
---
# Schedule::alwaysOnOneServer()

## Bản chất

`Schedule::alwaysOnOneServer()` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Process facade / Schedule: lịch chạy và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:rebuild')
    ->dailyAt('02:00')
    ->timezone('Asia/Ho_Chi_Minh')
    ->withoutOverlapping(90)
    ->onOneServer();
// Output: task có lịch 02:00, timezone rõ ràng, overlap lock và single-server lock.
// Output: mọi scheduler node dùng chung cache lock; một node nhận event, task vẫn cần idempotent.
```

**Bản chất.** `onOneServer()` đặt lock cho một scheduled event cụ thể, còn `Schedule::alwaysOnOneServer()` đặt mặc định đó cho các task đủ điều kiện được khai báo sau. Cả hai dùng shared cache lock; chúng không ghi nhận business completion. Closure không tên cần identity ổn định mới phối hợp được giữa node:

Đây là tiện ích tránh nhiều scheduler host cùng nhận task, không thay `withoutOverlapping()` (chống overlap của cùng task), idempotency handler hay healthy scheduler deployment.

**Khi dùng.** Dùng khi nhiều scheduler host cùng đăng ký một task và cần một node acquire lock. Không dùng thay `withoutOverlapping()` hoặc idempotent handler.

> [!NOTE]
> Khi kiểm tra, hai scheduler node chạy đồng thời chỉ một node acquire lock; test riêng `onOneServer()` cho từng task và `alwaysOnOneServer()` trước/sau thời điểm khai báo, vì cache cục bộ không chứng minh multi-node coordination.

`Schedule::alwaysOnOneServer()` đặt default `onOneServer()` trước các task đủ điều kiện; closure không tên vẫn cần identity ổn định nếu muốn phối hợp giữa node.

## Khi dùng

Dùng khi nhiều scheduler host cùng đăng ký một task và cần một node acquire lock. Không dùng thay `withoutOverlapping()` hoặc idempotent handler.

## Khi không dùng

Closure không tên cần identity ổn định mới phối hợp được giữa node: Đây là tiện ích tránh nhiều scheduler host cùng nhận task, không thay `withoutOverlapping()` (chống overlap của cùng task), idempotency handler hay healthy scheduler deployment.

## API liên quan

- [onOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-ononeserver)
- [Schedule::withoutOverlapping(...)](./catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping)
- [Schedule::runInBackground()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-runinbackground)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/context-processes-scheduling.md`.
- Bài nguồn: **Context, Process và Task Scheduling**; context: **Process facade / Schedule: lịch chạy và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
