---
id: catalog-15-search-indexing-scout-indexing-and-consistency-search
title: search()
summary: "Tra cứu search(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, search]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# search()

## Bản chất

`search()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Searchable model và projection / Query và indexing lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$results = Order::search($request->string('q')->toString())
    ->where('tenant_id', (string) $tenantId)
    ->paginate(20);
// Output: search result/paginator theo engine; ranking và hydration không phải Eloquent query semantics.
```

**Bản chất.** `search()` tạo Scout search builder và chuyển query sang configured engine. Ranking, typo tolerance, facets, pagination và model hydration phụ thuộc engine/package.

**Khi dùng.** Dùng cho full-text/relevance/typo/facet khi engine hỗ trợ. Với dữ liệu nhạy cảm, filter tenant tại engine rồi re-check authorization/canonical state trước serialize.

> [!WARNING]
> Search result có thể stale hoặc chứa ID record đã đổi quyền. Không coi candidate result là authorization proof; test empty index, engine timeout, stale document và hydration missing.

## Khi dùng

Dùng cho full-text/relevance/typo/facet khi engine hỗ trợ. Với dữ liệu nhạy cảm, filter tenant tại engine rồi re-check authorization/canonical state trước serialize.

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
