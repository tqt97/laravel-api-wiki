---
id: catalog-05-runtime-operations-context-processes-scheduling-schedule-runinbackground
title: Schedule::runInBackground()
summary: "Tra cứu Schedule::runInBackground(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, schedule-runinbackground]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Schedule::runInBackground()

## Bản chất

`Schedule::runInBackground()` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Process facade / Schedule: lịch chạy và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:compact')
    ->everyMinute()
    ->runInBackground();
// Output: scheduler không chờ command hoàn tất trong cùng foreground execution.
```

**Bản chất.** `runInBackground()` tách command/exec schedule khỏi process scheduler để command không block các task khác. Nó không biến command thành queued job và không cung cấp retry/durability.

**Khi dùng.** Dùng cho command CLI có process boundary rõ và cần tránh block scheduler. Với business work cần retry, dispatch job và giám sát queue thay vì chỉ chạy background shell.

> [!NOTE]
> Khi kiểm tra, scheduler tiếp tục tick nhưng command failure phải được thu thập qua exit code/log/process manager; không coi “đã fork” là “đã hoàn tất”.

## Khi dùng

Dùng cho command CLI có process boundary rõ và cần tránh block scheduler. Với business work cần retry, dispatch job và giám sát queue thay vì chỉ chạy background shell.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
