---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-chunkbyid
title: chunkById()
summary: "Tra cứu chunkById(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, chunkbyid]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# chunkById()

## Bản chất

`chunkById()` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Prunable models / Batch và hard delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
AuditLog::query()
    ->where('created_at', '<', $cutoff)
    ->whereNull('legal_hold_at')
    ->orderBy('id')
    ->chunkById(500, function (Collection $rows): void {
        // archive/delete batch này; ghi last id sau khi commit thành công.
    });

// Output: đọc theo keyset ID, tránh offset skip/duplicate khi tập dữ liệu thay đổi.
```

**Bản chất.** `chunkById()` chia query theo khóa và tự thêm điều kiện keyset. Nó ổn định hơn offset pagination khi xóa/update trong lúc scan, nhưng cần key đúng và query predicate không tạo vòng lặp vô hạn.

**Khi dùng.** Chọn khóa unique/indexed, batch size theo lock/memory/replica load và lưu checkpoint/range. Nếu query có custom order/alias, truyền column/alias đúng để không làm lệch điều kiện chunk.

> [!NOTE]
> Khi kiểm tra, chạy đồng thời insert/delete quanh checkpoint; mỗi ID phải được xử lý theo semantics đã công bố và không tạo vòng lặp vô hạn khi callback thay đổi predicate.

## Khi dùng

Chọn khóa unique/indexed, batch size theo lock/memory/replica load và lưu checkpoint/range. Nếu query có custom order/alias, truyền column/alias đúng để không làm lệch điều kiện chunk.

## Khi không dùng

}); // Output: đọc theo keyset ID, tránh offset skip/duplicate khi tập dữ liệu thay đổi.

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
