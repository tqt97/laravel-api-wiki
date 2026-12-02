---
id: catalog-15-search-indexing-scout-indexing-and-consistency-shouldbesearchable
title: shouldBeSearchable()
summary: "Tra cứu shouldBeSearchable(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Search & Indexing
language: PHP
source: Laravel Framework 13.x / api-catalog/15-search-indexing/scout-indexing-and-consistency.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, search-indexing, shouldbesearchable]
related: [catalog-15-search-indexing-scout-indexing-and-consistency-searchableas, catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray, catalog-15-search-indexing-scout-indexing-and-consistency-search]
updated: 2026-12-02
---
# shouldBeSearchable()

## Bản chất

`shouldBeSearchable()` là API được tách riêng từ bài **Scout, indexing và consistency**. Context nguồn: **Bảng tổng quan API / Searchable model và projection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function shouldBeSearchable(): bool
{
    return $this->status === 'published'
        && $this->tenant?->search_enabled === true;
}
// Output: true cho document được phép tồn tại trong index; false yêu cầu lifecycle xử lý removal/update.
```

**Bản chất.** Đây là admission rule cho sync model vào index. Khi false, engine/lifecycle có thể remove document hoặc bỏ qua update; không nên giả định document cũ tự biến mất nếu event không phát.

**Khi dùng.** Dùng cho điều kiện indexability ổn định từ canonical state.

> [!IMPORTANT]
> Khi field status/tenant policy đổi, phải phát indexing intent/remove tương ứng. Test transition true→false và false→true, không chỉ create model.

## Khi dùng

Dùng cho điều kiện indexability ổn định từ canonical state.

## Khi không dùng

Khi false, engine/lifecycle có thể remove document hoặc bỏ qua update; không nên giả định document cũ tự biến mất nếu event không phát.

## API liên quan

- [searchableAs()](./catalog-15-search-indexing-scout-indexing-and-consistency-searchableas)
- [toSearchableArray()](./catalog-15-search-indexing-scout-indexing-and-consistency-tosearchablearray)
- [search()](./catalog-15-search-indexing-scout-indexing-and-consistency-search)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/15-search-indexing/scout-indexing-and-consistency.md`.
- Bài nguồn: **Scout, indexing và consistency**; context: **Bảng tổng quan API / Searchable model và projection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
