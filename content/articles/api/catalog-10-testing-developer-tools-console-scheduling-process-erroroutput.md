---
id: catalog-10-testing-developer-tools-console-scheduling-process-erroroutput
title: errorOutput()
summary: "Tra cứu errorOutput(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, erroroutput]
related: [catalog-10-testing-developer-tools-console-scheduling-process-schedule-command, catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping, catalog-10-testing-developer-tools-console-scheduling-process-ononeserver]
updated: 2026-12-02
---
# errorOutput()

## Bản chất

`errorOutput()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Command và scheduler contract / Process ngoài ứng dụng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = Process::run('php artisan orders:rebuild --dry-run');

$stdout = $result->output();
$stderr = $result->errorOutput();
// Output: stdout và stderr được đọc riêng; có thể rỗng hoặc chứa thông tin nhạy cảm.
```

**Bản chất.** Hai API đọc output stream đã thu thập từ child process. Output có thể lớn, noisy, chứa path/token và không phải structured contract trừ khi command tự công bố format.

**Khi dùng.** Dùng để log/parse output đã allowlist và cap size. Với automation, ưu tiên exit code hoặc machine-readable JSON thay vì scrape text người đọc.

> [!WARNING]
> Redact secret/PII trước log và đặt output cap để tránh memory blow-up. Không coi stderr luôn là failure hoặc stdout luôn là success; dùng exit status cùng output.

## Khi dùng

Dùng để log/parse output đã allowlist và cap size. Với automation, ưu tiên exit code hoặc machine-readable JSON thay vì scrape text người đọc.

## Khi không dùng

> [!WARNING] > Redact secret/PII trước log và đặt output cap để tránh memory blow-up.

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
