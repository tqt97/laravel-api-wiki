---
id: catalog-05-runtime-operations-context-processes-scheduling-schedule-when
title: Schedule::when(...)
summary: "Tra cứu Schedule::when(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, schedule-when]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Schedule::when(...)

## Bản chất

`Schedule::when(...)` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Process facade / Schedule: lịch chạy và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:rebuild')
    ->daily()
    ->when(fn () => app(ReportWindow::class)->isOpen())
    ->skip(fn () => app(MaintenanceWindow::class)->isActive());
// Output: task chỉ được dispatch khi when=true và skip=false tại thời điểm scheduler đánh giá.
```

**Bản chất.** `when()` thêm điều kiện cho scheduled event; `skip()` loại event khi predicate trả true. Predicate chạy trên scheduler process trước command và không phải authorization/business transaction.

**Khi dùng.** Dùng cho điều kiện rẻ, deterministic như maintenance window hoặc feature flag. Đưa logic query nặng và mutation vào command/job để scheduler không bị chậm hoặc tạo race.

> [!NOTE]
> Khi kiểm tra, cả nhánh `when=false` và `skip=true` đều không dispatch task; predicate không được phụ thuộc request user hoặc state chỉ tồn tại trên một node nếu scheduler chạy phân tán.

| API | Tác dụng | Điều kiện/giới hạn |
| --- | --- | --- |
| `everyMinute`, `hourly`, `dailyAt`, `weekdays`, `cron` | Khai báo tần suất | Scheduler host cần được gọi đều; timezone/DST ảnh hưởng lịch |
| `timezone(...)` | Chọn timezone task | Hiểu DST và giờ bị lặp/khuyết nếu timezone có DST |
| `when(...)` / `skip(...)` | Điều kiện runtime | Predicate chạy trên scheduler; log khi task bị skip nếu cần vận hành |
| `withoutOverlapping($expiresAfterMinutes)` | Cache lock chống overlap cùng event, expiry tính theo phút | Cache store phải hỗ trợ lock; TTL quá ngắn gây overlap, quá dài có thể khóa task sau crash |
| `onOneServer()` | Atomic lock để chỉ một scheduler server nhận event | Các node cần dùng chung cache phù hợp; bảo đảm scheduler process khỏe |
| `Schedule::alwaysOnOneServer()` (Laravel 13) | Bật `onOneServer` mặc định cho task đủ điều kiện | Gọi trước khi định nghĩa task; closure không tên không áp dụng |
| `runInBackground()` | Cho phép command/exec schedule không block scheduler | Chỉ hỗ trợ với `command` và `exec`; không giải quyết duplicate/durability |
| `before` / `after` / `onSuccess` / `onFailure` | Hook observability/side effect quanh task | Đừng để hook lỗi che mất trạng thái task; log metric/exit code tường minh |
| `sendOutputTo`, `appendOutputTo`, `emailOutputTo` | Thu thập output command | Bảo vệ file/log/email khỏi secrets và output quá lớn |

Scheduler gọi một lần mỗi phút bởi cron/systemd, còn framework quyết định task đến hạn. `withoutOverlapping` và `onOneServer` dùng cache lock nhưng không biến logic task thành exactly-once: task có thể chết giữa side effect và đánh dấu hoàn tất. Handler vẫn nên idempotent, có checkpoint/outbox khi cần recovery.

## Khi dùng

Dùng cho điều kiện rẻ, deterministic như maintenance window hoặc feature flag. Đưa logic query nặng và mutation vào command/job để scheduler không bị chậm hoặc tạo race.

## Khi không dùng

| API | Tác dụng | Điều kiện/giới hạn | | --- | --- | --- | | `everyMinute`, `hourly`, `dailyAt`, `weekdays`, `cron` | Khai báo tần suất | Scheduler host cần được gọi đều; timezone/DST ảnh hưởng lịch | | `timezone(...)` | Chọn timezone task | Hiểu DST và giờ bị lặp/khuyết nếu timezone có DST | | `when(...)` / `skip(...)` | Điều kiện runtime | Predicate chạy trên scheduler; log khi task bị skip nếu cần vận hành | | `withoutOverlapping($expiresAfterMinutes)` | Cache lock chống overlap cùng event, expiry tính theo phút | Cache store phải hỗ trợ lock; TTL quá ngắn gây overlap, quá dài có thể khóa task sau crash | | `onOneServer()` | Atomic lock để chỉ một scheduler server nhận event | Các node cần dùng chung cache phù hợp; bảo đảm scheduler process khỏe | | `Schedule::alwaysOnOneServer()` (Laravel 13) | Bật `onOneServer` mặc định cho task đủ điều kiện | Gọi trước khi định nghĩa task; closure không tên không áp dụng | | `runInBackground()` | Cho phép command/exec schedule không block scheduler | Chỉ hỗ trợ với `command` và `exec`; không giải quyết duplicate/durability | | `before` / `after` / `onSuccess` / `onFailure` | Hook observability/side effect quanh task | Đừng để hook lỗi che mất trạng thái task; log metric/exit code tường minh | | `sendOutputTo`, `appendOutputTo`, `emailOutputTo` | Thu thập output command | Bảo vệ file/log/email khỏi secrets và output quá lớn | Scheduler gọi một lần mỗi phút bởi cron/systemd, còn framework quyết định task đến hạn.

## API liên quan

- [Schedule::alwaysOnOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver)
- [onOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-ononeserver)
- [Schedule::withoutOverlapping(...)](./catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/context-processes-scheduling.md`.
- Bài nguồn: **Context, Process và Task Scheduling**; context: **Process facade / Schedule: lịch chạy và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
