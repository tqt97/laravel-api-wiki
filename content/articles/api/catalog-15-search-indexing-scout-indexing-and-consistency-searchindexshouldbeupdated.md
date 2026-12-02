---
id: catalog-15-search-indexing-scout-indexing-and-consistency-searchindexshouldbeupdated
title: searchIndexShouldBeUpdated()
summary: "Tra cứu searchIndexShouldBeUpdated(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, searchindexshouldbeupdated]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable]
updated: 2026-12-02
---
# searchIndexShouldBeUpdated()

## Bản chất

`searchIndexShouldBeUpdated()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Query và indexing lifecycle / Drift, soft delete và rebuild**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function searchIndexShouldBeUpdated(): bool
{
    return $this->wasChanged(['title', 'status', 'updated_at']);
}
// Output: lifecycle chỉ phát update khi dependency projection được coi là thay đổi.
```

**Bản chất.** Đây là optimization gate cho reindex lifecycle. Nó chỉ an toàn khi dependency list bao phủ mọi field trực tiếp, accessor, relation và policy state trong projection/admission.

**Khi dùng.** Dùng để giảm indexing noise khi model có metadata không liên quan.

> [!IMPORTANT]
> `wasChanged()` của model cha không biết relation/tenant policy đổi. Phát indexing intent từ transaction/event của relation hoặc chạy reconciliation định kỳ.

## Khi dùng

Dùng để giảm indexing noise khi model có metadata không liên quan.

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
