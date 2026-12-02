---
id: catalog-15-search-indexing-scout-indexing-and-consistency-searchable
title: searchable()
summary: "Tra cứu searchable(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, searchable]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# searchable()

## Bản chất

`searchable()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Searchable model và projection / Query và indexing lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Order::query()
    ->where('tenant_id', $tenantId)
    ->where('status', 'published')
    ->searchable();
// Output: các model trong scope được import/update vào index; có thể sync hoặc queue tùy config.
```

**Bản chất.** `searchable()` biến model/collection/query thành indexing operation. Queue configuration, chunk size, engine bulk API và retry quyết định khi nào projection visible.

**Khi dùng.** Dùng cho backfill/reindex có scope, correlation ID và lag metric; tạo index mới rồi import trước cutover.

> [!WARNING]
> Lệnh không giới hạn có thể làm queue/engine quá tải. Test partial failure, retry ordering, duplicate import, rate limit provider và document count sau import.

## Khi dùng

Dùng cho backfill/reindex có scope, correlation ID và lag metric; tạo index mới rồi import trước cutover.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [searchableAs()](./catalog-15-search-indexing-scout-indexing-and-consistency-searchableas)
- [toSearchableArray()](./catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray)
- [shouldBeSearchable()](./catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/15-search-indexing/scout-indexing-and-consistency.md`.
- Bài nguồn: **Scout, indexing và consistency**; context: **Searchable model và projection / Query và indexing lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
