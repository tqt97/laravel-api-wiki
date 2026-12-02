---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-eachbyid
title: eachById()
summary: "Tra cứu eachById(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, eachbyid]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# eachById()

## Bản chất

`eachById()` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Prunable models / Batch và hard delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
AuditLog::query()
    ->where('created_at', '<', $cutoff)
    ->whereNull('legal_hold_at')
    ->eachById(function (AuditLog $log): void {
        $log->archiveToObjectStorage();
        $log->delete();
    }, count: 100);

// Output: xử lý từng model theo keyset; side effect từng record cần retry/idempotency riêng.
```

**Bản chất.** `eachById()` là biến thể per-record của keyset chunking. Nó thuận tiện cho cleanup từng item nhưng mỗi callback có thể fail giữa batch, tạo partial progress.

**Khi dùng.** Ghi trạng thái/attempt ID, retry item-safe, rate-limit storage/provider và resume từ ID cuối cùng. Không coi callback return thành transaction cho cả dataset.

> [!WARNING]
> Khi callback fail sau một item, item trước không được chạy lại ngoài idempotency contract; item lỗi và các item sau phải có trạng thái retry/checkpoint rõ.

## Khi dùng

Ghi trạng thái/attempt ID, retry item-safe, rate-limit storage/provider và resume từ ID cuối cùng. Không coi callback return thành transaction cho cả dataset.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [prunable()](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable)
- [model:prune](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune)
- [model:prune --pretend](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md`.
- Bài nguồn: **Retention, pruning và maintenance**; context: **Prunable models / Batch và hard delete**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
