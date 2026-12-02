---
id: catalog-01-eloquent-database-collections-and-streaming-collect-items
title: collect($items)
summary: "Tra cứu collect($items): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, collect-items]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# collect($items)

## Bản chất

`collect($items)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$items = collect(['01', '02', '03']);
$result = $items->map(fn (string $id) => (int) $id)->all();
// Output: [1, 2, 3]
```

**Bản chất.** `collect()` tạo một `Collection` eager từ array hoặc iterable. Mọi item đã được đưa vào memory trước khi `map()` chạy; nó không liên quan đến việc mở cursor database.

**Khi dùng.** Dùng để bắt đầu pipeline PHP với dữ liệu nhỏ hoặc đã được đọc từ boundary khác. Nếu input là query lớn, đừng gọi `get()->collect()` chỉ để đổi kiểu xử lý.

> [!NOTE]
> `collect()` không copy sâu object bên trong; mutate một object trong Collection vẫn mutate cùng instance được tham chiếu ở nơi khác.

## Khi dùng

Dùng để bắt đầu pipeline PHP với dữ liệu nhỏ hoặc đã được đọc từ boundary khác. Nếu input là query lớn, đừng gọi `get()->collect()` chỉ để đổi kiểu xử lý.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
