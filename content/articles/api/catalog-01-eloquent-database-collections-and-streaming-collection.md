---
id: catalog-01-eloquent-database-collections-and-streaming-collection
title: Collection
summary: "Tra cứu Collection: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, collection]
related: [catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection, catalog-01-eloquent-database-collections-and-streaming-first]
updated: 2026-12-02
---
# Collection

## Bản chất

`Collection` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = collect($rows);
$open = $orders->where('status', 'open')->values();
// Output: toàn bộ rows đã materialize trong memory; open là Collection mới.
```

**Bản chất.** Collection là eager, mọi item đã tồn tại trong memory trước khi pipeline chạy. Nó khác Eloquent Builder ở chỗ method như `filter()` không sửa SQL và không giảm rows database đã đọc.

**Khi dùng.** Dùng cho tập nhỏ/vừa hoặc dữ liệu đã hydrate; chuyển filter/aggregate xuống DB khi semantics có thể thực hiện bằng SQL.

> [!NOTE]
> Với `get()->filter()`, query count vẫn là 1 nhưng peak memory chứa toàn bộ result trước khi lọc. Nếu filter được đẩy xuống Builder, số row/bytes trả về phải giảm; đây là tiêu chí chọn API cho export lớn.

## Khi dùng

Dùng cho tập nhỏ/vừa hoặc dữ liệu đã hydrate; chuyển filter/aggregate xuống DB khi semantics có thể thực hiện bằng SQL.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)
- [first()](./catalog-01-eloquent-database-collections-and-streaming-first)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
