---
id: catalog-22-data-lifecycle-retention-pruning-and-maintenance-withoutevents
title: withoutEvents()
summary: "Tra cứu withoutEvents(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Data Lifecycle
language: PHP
source: Laravel Framework 13.x / api-catalog/22-data-lifecycle/retention-pruning-and-maintenance.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, data-lifecycle, withoutevents]
related: [catalog-22-data-lifecycle-retention-pruning-and-maintenance-prunable, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune, catalog-22-data-lifecycle-retention-pruning-and-maintenance-model-prune-pretend]
updated: 2026-12-02
---
# withoutEvents()

## Bản chất

`withoutEvents()` là API được tách riêng từ bài **Retention, pruning và maintenance**. Context nguồn: **Batch và hard delete / Safe maintenance**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
AuditLog::withoutEvents(function (): void {
    AuditLog::query()
        ->where('created_at', '<', $cutoff)
        ->delete();
});

// Output: model events bị tắt trong callback; audit/index/cache hooks cũng có thể bị bỏ qua.
```

**Bản chất.** `withoutEvents()` tắt model event dispatch trong scope callback. Nó không khóa bảng, không tạo audit và không làm external cleanup tự động.

**Khi dùng.** Chỉ dùng khi replacement path đã ghi nhận side effect cần thiết hoặc dữ liệu không có observer dependency. Không dùng như performance shortcut trước khi inventory listeners, search sync, cache invalidation và audit trail.

> [!WARNING]
> Bật `withoutEvents()` phải có replacement audit/cleanup assertion; nếu DB giảm row nhưng search/cache/audit còn orphan thì maintenance chưa đạt.

## Khi dùng

Chỉ dùng khi replacement path đã ghi nhận side effect cần thiết hoặc dữ liệu không có observer dependency. Không dùng như performance shortcut trước khi inventory listeners, search sync, cache invalidation và audit trail.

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
