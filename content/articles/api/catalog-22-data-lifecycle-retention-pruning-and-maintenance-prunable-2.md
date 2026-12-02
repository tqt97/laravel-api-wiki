---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable-2
title: Prunable
summary: "Tra cứu Prunable: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, prunable]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# Prunable

## Bản chất

`Prunable` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Prunable models / Batch và hard delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class SessionRecord extends Model implements Prunable
{
    public function prunable(): Builder
    {
        return static::where('expires_at', '<', now())
            ->whereNull('legal_hold_at');
    }
}

// Output: từng model được xử lý theo lifecycle prune; observers có thể quan sát delete và làm tăng chi phí.
```

**Bản chất.** `Prunable` phù hợp khi per-model lifecycle, observer, audit hoặc cleanup hook là một phần của contract. Hydrate từng model làm tăng query/memory/latency so với bulk delete.

**Khi dùng.** Dùng khi cần event/side effect có kiểm soát và handler idempotent. Nếu observer gọi external service, tách outbox/cleanup job thay vì giữ prune transaction mở.

> [!WARNING]
> Inject lỗi ở record thứ `n`: record trước đó có thể đã hoàn tất, nên phải ghi partial progress và retry an toàn thay vì giả định toàn batch rollback.

## Khi dùng

Dùng khi cần event/side effect có kiểm soát và handler idempotent. Nếu observer gọi external service, tách outbox/cleanup job thay vì giữ prune transaction mở.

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
