---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-scheduler-overlap-control
title: Scheduler overlap control
summary: "Tra cứu Scheduler overlap control: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, scheduler-overlap-control]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# Scheduler overlap control

## Bản chất

`Scheduler overlap control` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Batch và hard delete / Safe maintenance**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schedule::command('model:prune --model="App\\Models\\AuditLog"')
    ->dailyAt('02:00')
    ->onOneServer()
    ->withoutOverlapping(30);

// Output: scheduler cố giới hạn nhiều node/chạy chồng; lock store/TTL vẫn là một phần của deployment contract.
```

`onOneServer()` và `withoutOverlapping()` giảm nguy cơ hai run cùng prune, nhưng không thay unique claim/checkpoint nếu command crash hoặc lock hết hạn. Theo dõi run ID, duration, candidate count, deleted count, external cleanup failure và oldest unprocessed record.

**Bản chất.** Đây là lớp scheduler coordination, không phải transaction claim cho từng record.

**Khi dùng.** Kết hợp distributed lock với checkpoint/claim và lock TTL phù hợp. Kiểm tra nhiều node, process crash, clock skew và scheduler delay.

> [!NOTE]
> Khi kiểm tra, hai node không được cùng claim một batch; lock hết hạn phải không làm batch mới xóa lại record đang xử lý hoặc bỏ qua record chưa hoàn tất.

## Khi dùng

Kết hợp distributed lock với checkpoint/claim và lock TTL phù hợp. Kiểm tra nhiều node, process crash, clock skew và scheduler delay.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [prunable()](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable)
- [model:prune](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune)
- [model:prune --pretend](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md`.
- Bài nguồn: **Retention, pruning và maintenance**; context: **Batch và hard delete / Safe maintenance**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
