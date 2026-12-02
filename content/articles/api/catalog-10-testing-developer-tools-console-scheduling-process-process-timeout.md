---
id: catalog-10-testing-developer-tools-console-scheduling-process-process-timeout
title: Process::timeout()
summary: "Tra cứu Process::timeout(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, process-timeout]
related: [catalog-10-testing-developer-tools-console-scheduling-process-schedule-command, catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping, catalog-10-testing-developer-tools-console-scheduling-process-ononeserver]
updated: 2026-12-02
---
# Process::timeout()

## Bản chất

`Process::timeout()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Command và scheduler contract / Process ngoài ứng dụng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Process::timeout(20)
    ->run('php artisan orders:rebuild --dry-run');
// Output: ProcessResult chứa exit status, stdout/stderr và trạng thái timeout của child process.
```

**Bản chất.** `timeout()` đặt deadline cho process execution; `run()` thực thi đồng bộ và trả result sau khi child kết thúc hoặc timeout/error xảy ra.

**Khi dùng.** Dùng cho command ngoài app cần deadline, output và exit policy rõ. Secret không nên nằm trong command arguments vì có thể xuất hiện trong process list/log.

> [!WARNING]
> Timeout không tự chứng minh descendant process đã dừng sạch. Giới hạn output, signal/cleanup và process group theo OS; test timeout, signal và child leak trên môi trường deploy.

## Khi dùng

Dùng cho command ngoài app cần deadline, output và exit policy rõ. Secret không nên nằm trong command arguments vì có thể xuất hiện trong process list/log.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::command()](./catalog-10-testing-developer-tools-console-scheduling-process-schedule-command)
- [withoutOverlapping()](./catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping)
- [onOneServer()](./catalog-10-testing-developer-tools-console-scheduling-process-ononeserver)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/console-scheduling-process.md`.
- Bài nguồn: **Console, Scheduling và Process**; context: **Command và scheduler contract / Process ngoài ứng dụng**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
