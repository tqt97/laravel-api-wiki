---
id: catalog-15-search-indexing-scout-indexing-and-consistency-withoutsyncingtosearch
title: withoutSyncingToSearch()
summary: "Tra cứu withoutSyncingToSearch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, withoutsyncingtosearch]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# withoutSyncingToSearch()

## Bản chất

`withoutSyncingToSearch()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Query và indexing lifecycle / Drift, soft delete và rebuild**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Order::withoutSyncingToSearch(function () use ($orders): void {
    foreach ($orders as $order) {
        $order->updateQuietly(['status' => 'archived']);
    }
});
// Output: DB batch chạy mà automatic search sync bị tắt trong callback; index có thể stale sau đó.
```

**Bản chất.** API tạm tắt automatic synchronization trong callback. Nó tối ưu bulk maintenance nhưng cố ý mở consistency gap DB/index.

**Khi dùng.** Dùng khi có batch boundary và bước reindex/verify sau đó; callback failure phải có replay plan.

> [!WARNING]
> Đừng dùng trong request user-facing nếu không có repair path. Test callback throw, partial DB commit, reindex scope và visibility lag.

## Khi dùng

Dùng khi có batch boundary và bước reindex/verify sau đó; callback failure phải có replay plan.

## Khi không dùng

> [!WARNING] > Đừng dùng trong request user-facing nếu không có repair path.

## API liên quan

- [searchableAs()](./catalog-15-search-indexing-scout-indexing-and-consistency-searchableas)
- [toSearchableArray()](./catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray)
- [shouldBeSearchable()](./catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/15-search-indexing/scout-indexing-and-consistency.md`.
- Bài nguồn: **Scout, indexing và consistency**; context: **Query và indexing lifecycle / Drift, soft delete và rebuild**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
