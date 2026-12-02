---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-massprunable
title: MassPrunable
summary: "Tra cứu MassPrunable: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, massprunable]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# MassPrunable

## Bản chất

`MassPrunable` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Prunable models / Batch và hard delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class EventLog extends Model implements MassPrunable
{
    public function prunable(): Builder
    {
        return static::where('archived', true)
            ->where('created_at', '<', now()->subMonths(6));
    }
}

// Output: candidate được xóa theo bulk semantics; per-model hydration/events không còn là guarantee.
```

**Bản chất.** `MassPrunable` tối ưu volume bằng mass delete. Vì model không được hydrate như từng record, observer/model event và cleanup side effect không nên được giả định sẽ chạy như `Prunable`.

**Khi dùng.** Dùng cho bảng append-only đã có external cleanup riêng hoặc dữ liệu có thể rebuild. Kiểm tra foreign key cascade, trigger, index bloat, lock duration và khả năng rollback/restore trước khi bật.

> [!IMPORTANT]
> Chọn `MassPrunable` đồng nghĩa chấp nhận thay đổi lifecycle event. Đừng dùng nếu audit/index/cache cleanup phụ thuộc observer chưa được thay thế.

> [!WARNING]
> Nếu search index/cache cần cleanup theo từng ID, bulk delete phải có replacement projection/outbox; không chỉ kiểm tra số row còn lại trong DB.

## Khi dùng

Dùng cho bảng append-only đã có external cleanup riêng hoặc dữ liệu có thể rebuild. Kiểm tra foreign key cascade, trigger, index bloat, lock duration và khả năng rollback/restore trước khi bật.

## Khi không dùng

Vì model không được hydrate như từng record, observer/model event và cleanup side effect không nên được giả định sẽ chạy như `Prunable`. Đừng dùng nếu audit/index/cache cleanup phụ thuộc observer chưa được thay thế.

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
