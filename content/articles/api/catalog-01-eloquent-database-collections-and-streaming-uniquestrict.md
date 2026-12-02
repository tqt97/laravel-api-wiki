---
id: catalog-01-eloquent-database-collections-and-streaming-uniquestrict
title: uniqueStrict()
summary: "Tra cứu uniqueStrict(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, uniquestrict]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# uniqueStrict()

## Bản chất

`uniqueStrict()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **`chunkById` khác offset chunk / Bộ lọc nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$values = collect([1, '1', 2])->uniqueStrict()->values();
// Output: 1 và '1' được coi là khác kiểu; output là [1, '1', 2].
```

**Bản chất.** `uniqueStrict()` dedup bằng strict comparison, tránh việc PHP coi một số string/numeric là tương đương.

**Khi dùng.** Dùng khi type là một phần của identity; không nhầm với database collation/case sensitivity.

> [!NOTE]
> `uniqueStrict()` phân biệt kiểu trong PHP nhưng không thay đổi collation, cast hay case-sensitivity của database; đừng dùng nó để suy ra DB uniqueness.

## Khi dùng

Dùng khi type là một phần của identity; không nhầm với database collation/case sensitivity.

## Khi không dùng

``` **Bản chất.** `uniqueStrict()` dedup bằng strict comparison, tránh việc PHP coi một số string/numeric là tương đương. > [!NOTE] > `uniqueStrict()` phân biệt kiểu trong PHP nhưng không thay đổi collation, cast hay case-sensitivity của database; đừng dùng nó để suy ra DB uniqueness.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **`chunkById` khác offset chunk / Bộ lọc nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
