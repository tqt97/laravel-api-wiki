---
id: catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping
title: Schedule::withoutOverlapping(...)
summary: "Tra cứu Schedule::withoutOverlapping(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, schedule-withoutoverlapping]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-runinbackground]
updated: 2026-12-02
---
# Schedule::withoutOverlapping(...)

## Bản chất

`Schedule::withoutOverlapping(...)` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Process facade / Schedule: lịch chạy và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:rebuild')
    ->hourly()
    ->withoutOverlapping(30);
// Output: event mới không chạy khi lock của cùng scheduled task còn hiệu lực.
```

**Bản chất.** `withoutOverlapping()` tạo cache lock theo identity của scheduled event và giải phóng khi task kết thúc hoặc TTL hết. Lock ngăn overlap tạm thời; không ghi nhận business completion.

**Khi dùng.** Dùng khi một task không an toàn chạy đồng thời, chẳng hạn rebuild cùng một partition. Chọn TTL dài hơn runtime bình thường nhưng vẫn có recovery sau process crash.

> [!WARNING]
> Khi kiểm tra, task không chạy song song trên shared lock store; TTL quá ngắn tạo overlap, quá dài làm task bị skip sau crash. Handler vẫn cần idempotency vì crash có thể xảy ra sau side effect trước khi lock được release.

## Khi dùng

Dùng khi một task không an toàn chạy đồng thời, chẳng hạn rebuild cùng một partition. Chọn TTL dài hơn runtime bình thường nhưng vẫn có recovery sau process crash.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::alwaysOnOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver)
- [onOneServer()](./catalog-05-runtime-operations-context-processes-scheduling-ononeserver)
- [Schedule::runInBackground()](./catalog-05-runtime-operations-context-processes-scheduling-schedule-runinbackground)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/05-runtime-operations/context-processes-scheduling.md`.
- Bài nguồn: **Context, Process và Task Scheduling**; context: **Process facade / Schedule: lịch chạy và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
