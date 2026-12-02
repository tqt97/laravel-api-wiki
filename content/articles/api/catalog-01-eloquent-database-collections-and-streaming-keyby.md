---
id: catalog-01-eloquent-database-collections-and-streaming-keyby
title: keyBy()
summary: "Tra cứu keyBy(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, keyby]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# keyBy()

## Bản chất

`keyBy()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **`chunkById` khác offset chunk / Bộ lọc nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$bySku = collect($products)->keyBy('sku');
// Output: lookup map theo sku; item sau ghi đè nếu sku trùng.
```

**Bản chất.** `keyBy()` tạo map một item cho mỗi key, khác `groupBy()` giữ nhiều item cùng key.

**Khi dùng.** Dùng cho lookup trong memory sau khi đã quyết định semantics duplicate.

> [!NOTE]
> Nếu duplicate là bất thường, test input có hai item cùng key và yêu cầu log/throw trước khi map; nếu không, kết quả chỉ còn item sau cùng và mất bằng chứng item đầu.

## Khi dùng

Dùng cho lookup trong memory sau khi đã quyết định semantics duplicate.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
