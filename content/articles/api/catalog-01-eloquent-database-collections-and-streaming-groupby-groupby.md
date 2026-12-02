---
id: catalog-01-eloquent-database-collections-and-streaming-groupby-groupby
title: groupBy($groupBy)
summary: "Tra cứu groupBy($groupBy): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, groupby-groupby]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# groupBy($groupBy)

## Bản chất

`groupBy($groupBy)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$byStatus = collect(['new', 'paid', 'new'])
    ->groupBy(fn (string $status) => $status);
// Output: mọi occurrence cùng key được gom chung: new => ['new', 'new']; paid => ['paid'].
```

**Bản chất.** `groupBy()` materialize map theo key và gom mọi item cùng key, không giữ khái niệm “đoạn liên tiếp” như `chunkBy()`. Nó chạy trong PHP trên tập đã có trong memory.

**Khi dùng.** Dùng cho nhóm nhỏ cần truy cập theo key; nếu mục tiêu là aggregate/filter ở database hoặc dữ liệu lớn, dùng SQL `GROUP BY` hoặc stream/chunk phù hợp.

> [!NOTE]
> Cùng một key xuất hiện ở đầu và cuối input phải nằm trong cùng group; nếu cần giữ hai đoạn riêng, chọn `chunkBy()` thay vì `groupBy()`.

| `API` | Hành vi | Chọn khi |
| `---` | --- | --- |
| `collect($items)` | Tạo Collection đã materialized | Nguồn vốn nhỏ hoặc đã ở memory |
| `Collection::lazy()` | Tạo LazyCollection từ Collection hiện có | Muốn lazy ở các bước sau; không giảm memory đã dùng để tạo Collection |
| `LazyCollection::make($generator)` | Bọc iterable/generator | Đọc stream, file hoặc nguồn tự sinh |
| `tapEach($callback)` | Gắn callback chạy lười trên từng item được consumer lấy | Đo tiến độ/log nhẹ mà giữ item; side effect chỉ chạy khi iterate và có thể chạy lại nếu pipeline bị replay |
| `cursor()` | Một truy vấn; hydrate từng model khi iterate | Đọc tuần tự và không cần eager load relations |
| `lazy($chunkSize)` | Nhiều truy vấn theo offset/chunk theo API | Quét tuần tự khi dataset không bị thay đổi gây lệch offset |
| `lazyById($size, $column, $alias)` | Chunk theo khóa tăng/giảm | Quét/update rows khi dữ liệu có thể đổi trong lúc chạy |

`cursor()` không eager load relationships; truy cập relation trong vòng lặp có thể tạo N+1. Driver/PDO có thể buffer result nên một model tại một thời điểm không nhất thiết đồng nghĩa memory luôn hằng số với mọi driver/data volume. Đo trên connection thật.

## Khi dùng

Dùng cho nhóm nhỏ cần truy cập theo key; nếu mục tiêu là aggregate/filter ở database hoặc dữ liệu lớn, dùng SQL `GROUP BY` hoặc stream/chunk phù hợp.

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
