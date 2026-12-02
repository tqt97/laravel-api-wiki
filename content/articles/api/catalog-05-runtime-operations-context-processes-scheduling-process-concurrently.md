---
id: catalog-05-runtime-operations-context-processes-scheduling-process-concurrently
title: Process::concurrently(...)
summary: "Tra cứu Process::concurrently(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, process-concurrently]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Process::concurrently(...)

## Bản chất

`Process::concurrently(...)` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$results = Process::pool(fn ($pool) => [
    $pool->path(base_path())->command('php artisan reports:one'),
    $pool->path(base_path())->command('php artisan reports:two'),
])->concurrently()->wait();
// Output: nhiều OS process chạy song song; mỗi result giữ exit code/stdout/stderr riêng.
```

**Bản chất.** Pool/concurrent điều phối nhiều OS process độc lập, khác với `Concurrency::run()` chạy closure theo concurrency driver. Mỗi process có resource, environment và failure riêng; output order không đồng nghĩa completion order.

**Khi dùng.** Dùng cho executable độc lập có input serializable và giới hạn concurrency rõ. Không dùng để làm nhiều ghi database atomic hoặc vượt quota downstream bằng cách tăng process.

> [!NOTE]
> Khi kiểm tra, một child failure không làm mất kết quả của child khác và tổng process count nằm trong CPU/memory limit; cần quyết định rõ fail-fast hay aggregate errors trước khi chạy.

| Nhu cầu | Dùng | Bền vững sau process crash? |
| --- | --- | --- |
| Correlation/metadata cho log và job | `Context` | Chỉ được truyền cùng job; bản thân Context không phải storage |
| Gọi executable cục bộ, lấy stdout/stderr | `Process` | Không |
| Chạy tác vụ định kỳ | Scheduler + command/job | Theo cơ chế dispatch/queue của task |
| Ngăn command/task chạy trùng tạm thời | Cache atomic lock / `Isolatable` | Lock có TTL; không đảm bảo exactly-once |
| Thực hiện business work có retry/recovery | Queue + idempotent handler/outbox | Theo durability của queue/workflow |

## Khi dùng

Dùng cho executable độc lập có input serializable và giới hạn concurrency rõ. Không dùng để làm nhiều ghi database atomic hoặc vượt quota downstream bằng cách tăng process.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::alwaysOnOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver)
- [onOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-ononeserver)
- [Schedule::withoutOverlapping(...)](./catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/context-processes-scheduling.md`.
- Bài nguồn: **Context, Process và Task Scheduling**; context: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
