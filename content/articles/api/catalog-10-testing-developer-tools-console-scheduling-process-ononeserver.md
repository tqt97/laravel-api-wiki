---
id: catalog-10-testing-developer-tools-console-scheduling-process-ononeserver
title: onOneServer()
summary: "Tra cứu onOneServer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, ononeserver]
related: [catalog-10-testing-developer-tools-console-scheduling-process-schedule-command, catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping, catalog-10-testing-developer-tools-console-scheduling-process-process-timeout]
updated: 2026-12-02
---
# onOneServer()

## Bản chất

`onOneServer()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Bảng tổng quan API / Command và scheduler contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('reports:rollup')
    ->dailyAt('02:00')
    ->onOneServer();
// Output: một scheduler node trong cluster giành lock để dispatch event tại mỗi tick.
```

**Bản chất.** `onOneServer()` phối hợp nhiều scheduler host để chỉ một node dispatch event. Nó khác `withoutOverlapping()`, vốn bảo vệ execution của task.

**Khi dùng.** Dùng khi scheduler chạy nhiều node và event có identity ổn định. Shared cache phải có lock semantics nhất quán.

> [!IMPORTANT]
> Nếu cache lock không shared, mỗi node có thể tưởng mình là owner. `onOneServer()` không làm command idempotent và không thay lock nghiệp vụ.

## Khi dùng

Dùng khi scheduler chạy nhiều node và event có identity ổn định. Shared cache phải có lock semantics nhất quán.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::command()](./catalog-10-testing-developer-tools-console-scheduling-process-schedule-command)
- [withoutOverlapping()](./catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping)
- [Process::timeout()](./catalog-10-testing-developer-tools-console-scheduling-process-process-timeout)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/console-scheduling-process.md`.
- Bài nguồn: **Console, Scheduling và Process**; context: **Bảng tổng quan API / Command và scheduler contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
