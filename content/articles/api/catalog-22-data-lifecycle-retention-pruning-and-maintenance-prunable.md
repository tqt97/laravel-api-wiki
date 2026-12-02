---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable
title: prunable()
summary: "Tra cứu prunable(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, prunable]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend, catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2]
updated: 2026-12-02
---
# prunable()

## Bản chất

`prunable()` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Mô hình data lifecycle / Prunable models**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class AuditLog extends Model implements Prunable
{
    public function prunable(): Builder
    {
        return static::query()
            ->where('created_at', '<', now()->subYear())
            ->whereNull('legal_hold_at')
            ->where('retention_class', 'standard');
    }
}

// Output: query chỉ chọn audit log quá hạn, không bị legal hold và thuộc retention class phù hợp.
```

**Bản chất.** `prunable()` định nghĩa candidate query cho model pruning. Nó là policy-to-query seam, không phải nơi để thực hiện side effect hoặc load toàn bộ bảng.

**Khi dùng.** Giữ predicate deterministic, có index phù hợp và bao gồm tenant/legal hold/business terminal state. Test candidate query bằng boundary dates, timezone, null hold, soft delete và tenant-specific policy.

**Không nên dùng.** Không đặt `$model->delete()`, gọi provider hoặc xóa object storage trong `prunable()`. Query này có thể được chạy ở dry-run và trong process pruning khác nhau.

> [!WARNING]
> Khi kiểm tra, record đúng cutoff nhưng có legal hold/retention class khác phải không xuất hiện trong candidate; pretend và execution phải dùng cùng predicate policy.

## Khi dùng

Giữ predicate deterministic, có index phù hợp và bao gồm tenant/legal hold/business terminal state. Test candidate query bằng boundary dates, timezone, null hold, soft delete và tenant-specific policy.

## Khi không dùng

**Không nên dùng.** Không đặt `$model->delete()`, gọi provider hoặc xóa object storage trong `prunable()`.

## API liên quan

- [model:prune](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune)
- [model:prune --pretend](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend)
- [Prunable](./catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md`.
- Bài nguồn: **Retention, pruning và maintenance**; context: **Mô hình data lifecycle / Prunable models**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
