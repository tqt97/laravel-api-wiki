---
id: catalog-01-eloquent-database-collections-and-streaming-sliding
title: sliding()
summary: "Tra cứu sliding(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, sliding]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# sliding()

## Bản chất

`sliding()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **`chunkById` khác offset chunk / Bộ lọc nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$windows = collect([1, 2, 3, 4])->sliding(3);
// Output: [[1,2,3], [2,3,4]]; các window chồng lấn item.
```

**Bản chất.** `sliding()` tạo các cửa sổ liên tiếp và materialize từng window; đây là in-memory windowing, không phải SQL window function.

**Khi dùng.** Dùng cho rolling average/batch nhỏ; kiểm soát size vì source Collection vẫn nằm trong memory.

> [!NOTE]
> Nếu cần window trên hàng triệu row, đẩy aggregate/window function xuống database hoặc stream có bounded buffer.

## Khi dùng

Dùng cho rolling average/batch nhỏ; kiểm soát size vì source Collection vẫn nằm trong memory.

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
