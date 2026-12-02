---
id: catalog-10-testing-developer-tools-console-scheduling-process-withoutoverlapping
title: withoutOverlapping()
summary: "Tra cứu withoutOverlapping(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Testing & Tools
language: PHP
source: Laravel Framework 13.x / api-catalog/10-testing-developer-tools/console-scheduling-process.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, testing-developer-tools, withoutoverlapping]
related: [catalog-10-testing-developer-tools-console-scheduling-process-schedule-command, catalog-10-testing-developer-tools-console-scheduling-process-ononeserver, catalog-10-testing-developer-tools-console-scheduling-process-process-timeout]
updated: 2026-12-02
---
# withoutOverlapping()

## Bản chất

`withoutOverlapping()` là API được tách riêng từ bài **Console, Scheduling và Process**. Context nguồn: **Bảng tổng quan API / Command và scheduler contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('orders:rebuild')
    ->hourly()
    ->withoutOverlapping(30);
// Output: lần chạy mới không bắt đầu khi mutex task còn sống; TTL lock tối đa 30 phút.
```

**Bản chất.** `withoutOverlapping()` tạo mutex cho cùng scheduled event dựa trên cache lock. TTL là thời gian lock tối đa, không phải timeout dừng process hiện tại.

**Khi dùng.** Dùng khi command không an toàn khi chạy chồng. Command vẫn phải idempotent và có checkpoint vì process có thể chết giữa side effect.

> [!WARNING]
> Task chạy lâu hơn TTL có thể overlap; TTL quá dài sau crash có thể block task. Test runtime worst-case, stale lock cleanup và retry/recovery riêng.

## Khi dùng

Dùng khi command không an toàn khi chạy chồng. Command vẫn phải idempotent và có checkpoint vì process có thể chết giữa side effect.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Schedule::command()](./catalog-10-testing-developer-tools-console-scheduling-process-schedule-command)
- [onOneServer()](./catalog-10-testing-developer-tools-console-scheduling-process-ononeserver)
- [Process::timeout()](./catalog-10-testing-developer-tools-console-scheduling-process-process-timeout)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/10-testing-developer-tools/console-scheduling-process.md`.
- Bài nguồn: **Console, Scheduling và Process**; context: **Bảng tổng quan API / Command và scheduler contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
