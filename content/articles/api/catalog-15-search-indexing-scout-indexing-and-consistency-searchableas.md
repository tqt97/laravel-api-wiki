---
id: catalog-15-search-indexing-scout-indexing-and-consistency-searchableas
title: searchableAs()
summary: "Tra cứu searchableAs(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, searchableas]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable, catalog-15-search-indexing-scout-indexing-and-consistency-search]
updated: 2026-12-02
---
# searchableAs()

## Bản chất

`searchableAs()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Bảng tổng quan API / Searchable model và projection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function searchableAs(): string
{
    return 'orders_'.app()->environment().'_v3';
}
// Output: mọi operation của model dùng index name versioned theo environment/schema.
```

**Bản chất.** `searchableAs()` xác định tên index/collection mà model dùng. Tên thường gắn với mapping, analyzer, synonym, alias hoặc tenant strategy.

**Khi dùng.** Dùng khi cần version schema, bounded context hoặc tách environment. Đổi tên phải coi là migration: tạo index mới, backfill, verify rồi chuyển traffic.

> [!IMPORTANT]
> Deploy code đổi index name trước khi backfill có thể làm search rỗng. Test index existence/mapping, document count, sample query và cutover/rollback path.

## Khi dùng

Dùng khi cần version schema, bounded context hoặc tách environment. Đổi tên phải coi là migration: tạo index mới, backfill, verify rồi chuyển traffic.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [toSearchableArray()](./catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray)
- [shouldBeSearchable()](./catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable)
- [search()](./catalog-15-search-indexing-scout-indexing-and-consistency-search)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/15-search-indexing/scout-indexing-and-consistency.md`.
- Bài nguồn: **Scout, indexing và consistency**; context: **Bảng tổng quan API / Searchable model và projection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
