---
id: catalog-05-runtime-operations-context-processes-scheduling-process-start
title: Process::start(...)
summary: "Tra cứu Process::start(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, process-start]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Process::start(...)

## Bản chất

`Process::start(...)` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$process = Process::timeout(10)->start('php artisan about');
$result = $process->wait();
// Output: process được khởi chạy bất đồng bộ, sau `wait()` có ProcessResult và exit code.
```

**Bản chất.** `Process::start()` trả process handle trước khi command kết thúc; caller phải theo dõi output, timeout, signal và gọi `wait()`/đọc kết quả phù hợp. Async ở đây chỉ là OS process lifecycle, không phải queue durability.

**Khi dùng.** Dùng khi cần đọc output trong lúc process chạy hoặc phối hợp nhiều executable. Với request path, đặt timeout thấp và không giữ process handle qua request boundary.

> [!WARNING]
> Khi kiểm tra, process không còn orphan khi caller timeout/failure; test cả command treo và exit non-zero. Process crash hoặc app restart có thể làm mất work, nên business recovery phải nằm ở queue/workflow.

## Khi dùng

Dùng khi cần đọc output trong lúc process chạy hoặc phối hợp nhiều executable. Với request path, đặt timeout thấp và không giữ process handle qua request boundary.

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
