---
id: catalog-05-runtime-operations-context-processes-scheduling-process-run
title: Process::run()
summary: "Tra cứu Process::run(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Runtime & Operations
language: PHP
source: Laravel Framework 13.x / api-catalog/05-runtime-operations/context-processes-scheduling.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, runtime-operations, process-run]
related: [catalog-05-runtime-operations-context-processes-scheduling-schedule-alwaysononeserver, catalog-05-runtime-operations-context-processes-scheduling-ononeserver, catalog-05-runtime-operations-context-processes-scheduling-schedule-withoutoverlapping]
updated: 2026-12-02
---
# Process::run()

## Bản chất

`Process::run()` là API được tách riêng từ bài **Context, Process và Task Scheduling**. Context nguồn: **Tác vụ chạy dưới phút và deploy / Chọn đúng cơ chế thực thi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Process::path(base_path())
    ->timeout(10)
    ->env(['APP_ENV' => 'diagnostic'])
    ->run('php artisan about');

// Output: ProcessResult chứa exit code/stdout/stderr; failed() không tự retry.
```

**Bản chất.** `Process::run()` tạo OS process và trả `ProcessResult`; `start()` bất đồng bộ, còn pool/concurrently điều phối nhiều process. Đây không phải queue job và không tự durable sau restart.

**Khi dùng.** Dùng cho executable allowlist như diagnostic/compiler. Truyền input bằng argument array, giới hạn timeout/env/working directory và tuyệt đối không nối shell command từ user input.

> [!NOTE]
> Khi kiểm tra, exit code, stdout và stderr được kiểm tra riêng; timeout/failed process không tự retry và input không được phép quyết định executable tùy ý.

## Khi dùng

Dùng cho executable allowlist như diagnostic/compiler. Truyền input bằng argument array, giới hạn timeout/env/working directory và tuyệt đối không nối shell command từ user input.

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
