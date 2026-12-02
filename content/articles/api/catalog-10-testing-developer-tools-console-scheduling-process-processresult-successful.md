---
id: catalog-10-testing-developer-tools-console-scheduling-process-processresult-successful
title: ProcessResult::successful()
summary: "Tra cứu ProcessResult::successful(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, processresult-successful]
related: [catalog-10-testing-developer-tools-console-scheduling-process-schedule-command, catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping, catalog-10-testing-developer-tools-console-scheduling-process-ononeserver]
updated: 2026-12-02
---
# ProcessResult::successful()

## Bản chất

`ProcessResult::successful()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Command và scheduler contract / Process ngoài ứng dụng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Process::run('php artisan orders:rebuild --dry-run');

if ($result->successful()) {
    logger()->info('rebuild completed', ['output' => $result->output()]);
}
// Output: nhánh success chỉ chạy khi exit status được coi là thành công.
```

**Bản chất.** `successful()` kiểm tra exit status của child process. Exit 0 là tín hiệu process báo thành công, không phải proof DB update/provider side effect đúng.

**Khi dùng.** Dùng để map OS process result vào command/job status trước khi parse output hoặc checkpoint.

> [!NOTE]
> Test exit 0, non-zero, timeout và exception riêng. Business completion cần tiêu chí kiểm chứng domain/checkpoint, không chỉ `successful()`.

## Khi dùng

Dùng để map OS process result vào command/job status trước khi parse output hoặc checkpoint.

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
