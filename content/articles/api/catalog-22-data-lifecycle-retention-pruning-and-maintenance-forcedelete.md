---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-forcedelete
title: forceDelete()
summary: "Tra cứu forceDelete(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, forcedelete]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# forceDelete()

## Bản chất

`forceDelete()` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Prunable models / Batch và hard delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$record->forceDelete();
// Output: SoftDeletes record bị xóa vật lý khỏi bảng; không còn khôi phục bằng restore().
```

**Bản chất.** `forceDelete()` vượt qua soft-delete boundary và xóa row thật. Đây là destructive operation, thường không thể undo nếu không có backup/archive.

**Khi dùng.** Chỉ dùng sau legal hold check, approval/retention proof, external artifact cleanup và backup/recovery verification. Với privacy erasure, cần xác định cả search/cache/object storage/replica/backup retention.

> [!IMPORTANT]
> Sau commit, `restore()` không thể phục hồi row; runbook phải chứng minh archive/backup restore hoặc privacy-erasure evidence trước khi cho phép hard delete.

## Khi dùng

Chỉ dùng sau legal hold check, approval/retention proof, external artifact cleanup và backup/recovery verification. Với privacy erasure, cần xác định cả search/cache/object storage/replica/backup retention.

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
