---
id: catalog-15-search-indexing-scout-indexing-and-consistency-where
title: where()
summary: "Tra cứu where(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, where]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# where()

## Bản chất

`where()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Searchable model và projection / Query và indexing lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$results = Order::search('invoice')
    ->where('tenant_id', (string) $tenantId)
    ->where('status', 'published')
    ->get();
// Output: engine chỉ trả candidate khớp filter đã index; field type/engine semantics quyết định kết quả.
```

**Bản chất.** `where()` trên Scout là filter gửi tới search engine, không phải Query Builder `where()`. Field phải được index/filterable đúng kiểu.

**Khi dùng.** Dùng filter để giảm candidate set và bảo vệ tenant/visibility query path; vẫn authorize canonical resource.

> [!IMPORTANT]
> Filter field bị thiếu mapping, sai type hoặc stale có thể trả thiếu/thừa. Test tenant isolation, numeric/date/string semantics và filter ngoài engine capability.

## Khi dùng

Dùng filter để giảm candidate set và bảo vệ tenant/visibility query path; vẫn authorize canonical resource.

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
