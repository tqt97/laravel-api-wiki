---
id: catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray
title: toSearchableArray()
summary: "Tra cứu toSearchableArray(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, tosearchablearray]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable, catalog-15-search-indexing-scout-indexing-and-consistency-search]
updated: 2026-12-02
---
# toSearchableArray()

## Bản chất

`toSearchableArray()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Bảng tổng quan API / Searchable model và projection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function toSearchableArray(): array
{
    return [
        'id' => (string) $this->getKey(),
        'tenant_id' => (string) $this->tenant_id,
        'title' => $this->title,
        'status' => $this->status,
        'updated_at' => $this->updated_at?->timestamp,
    ];
}
// Output: document projection có type/tenant/status rõ để engine search/filter/sort.
```

**Bản chất.** Method là projection boundary từ Eloquent model sang document search. Nó quyết định field nào searchable/filterable/sortable và dữ liệu nào được sao chép khỏi DB.

**Khi dùng.** Chỉ đưa field cần cho search; chuẩn hóa type và thêm tenant/visibility/version khi cần. Eager-load mọi relation/accessor được dùng trước bulk import.

> [!WARNING]
> Projection có thể lộ PII hoặc tạo N+1. Test field allowlist, type mapping, missing relation, query count và document schema; index không tự áp policy DB.

## Khi dùng

Chỉ đưa field cần cho search; chuẩn hóa type và thêm tenant/visibility/version khi cần. Eager-load mọi relation/accessor được dùng trước bulk import.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [searchableAs()](./catalog-15-search-indexing-scout-indexing-and-consistency-searchableas)
- [shouldBeSearchable()](./catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable)
- [search()](./catalog-15-search-indexing-scout-indexing-and-consistency-search)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/15-search-indexing/scout-indexing-and-consistency.md`.
- Bài nguồn: **Scout, indexing và consistency**; context: **Bảng tổng quan API / Searchable model và projection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
