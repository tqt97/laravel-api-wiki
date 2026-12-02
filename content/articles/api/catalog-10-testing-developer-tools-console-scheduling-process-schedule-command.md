---
id: catalog-10-testing-developer-tools-console-scheduling-process-schedule-command
title: Schedule::command()
summary: "Tra cứu Schedule::command(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, schedule-command]
related: [catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping, catalog-10-testing-developer-tools-console-scheduling-process-ononeserver, catalog-10-testing-developer-tools-console-scheduling-process-process-timeout]
updated: 2026-12-02
---
# Schedule::command()

## Bản chất

`Schedule::command()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Bảng tổng quan API / Command và scheduler contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('orders:rebuild', ['--dry-run'])
    ->hourly();
// Output: scheduled event được đăng ký; scheduler chỉ tạo execution attempt ở các tick phù hợp.
```

**Bản chất.** `Schedule::command()` tạo scheduled event cho Artisan command. Nó không chạy command ngay và không xác nhận command đã thành công.

**Khi dùng.** Dùng khi command có input ổn định, exit code rõ, output/log quan sát được và có policy retry/recovery.

> [!NOTE]
> Test nên kiểm tra event expression, arguments, timezone và command identity; integration test worker mới chứng minh command thực sự chạy.

## Khi dùng

Dùng khi command có input ổn định, exit code rõ, output/log quan sát được và có policy retry/recovery.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [withoutOverlapping()](./catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping)
- [onOneServer()](./catalog-10-testing-developer-tools-console-scheduling-process-ononeserver)
- [Process::timeout()](./catalog-10-testing-developer-tools-console-scheduling-process-process-timeout)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/console-scheduling-process.md`.
- Bài nguồn: **Console, Scheduling và Process**; context: **Bảng tổng quan API / Command và scheduler contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
