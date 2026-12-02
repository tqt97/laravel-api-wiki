---
id: catalog-15-search-indexing-scout-indexing-and-consistency-onlytrashed
title: onlyTrashed()
summary: "Tra cứu onlyTrashed(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, onlytrashed]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# onlyTrashed()

## Bản chất

`onlyTrashed()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Query và indexing lifecycle / Drift, soft delete và rebuild**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$all = Order::search('invoice')->withTrashed()->get();
$deleted = Order::search('invoice')->onlyTrashed()->get();
// Output: query mở rộng/lọc soft-deleted document theo engine/config; không tự restore hoặc purge index.
```

**Bản chất.** `withTrashed()` include document soft-deleted; `onlyTrashed()` chỉ lấy nhóm đó. Đây là query-time scope, không chứng minh document còn trong index hay record còn hợp lệ trong DB.

**Khi dùng.** Dùng cho admin recovery/reconciliation có authorization, retention và canonical DB check.

> [!WARNING]
> Nếu document đã purge khỏi engine, thêm `withTrashed()` không phục hồi nó. Không public “trash search” nếu index chứa dữ liệu nhạy cảm hoặc soft-delete policy chưa rõ.

## Khi dùng

Dùng cho admin recovery/reconciliation có authorization, retention và canonical DB check.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
