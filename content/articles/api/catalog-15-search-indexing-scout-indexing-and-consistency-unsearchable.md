---
id: catalog-15-search-indexing-scout-indexing-and-consistency-unsearchable
title: unsearchable()
summary: "Tra cứu unsearchable(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, unsearchable]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# unsearchable()

## Bản chất

`unsearchable()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Searchable model và projection / Query và indexing lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->unsearchable();
// Output: document của order được yêu cầu remove khỏi search projection; DB record không tự bị xóa.
```

**Bản chất.** `unsearchable()` gỡ model khỏi index. Delete có thể race với update job đang queue, khiến document cũ quay lại nếu không có version/order guard.

**Khi dùng.** Dùng trong delete/retention/privacy erasure có scope rõ.

> [!IMPORTANT]
> Với privacy deletion, verify primary index, replica, cache, suggestion và provider retention/backup. Test delete→late update race và ensure stale document không resurrect.

## Khi dùng

Dùng trong delete/retention/privacy erasure có scope rõ.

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
