---
id: catalog-01-eloquent-database-collections-and-streaming-chunkby
title: chunkBy()
summary: "Tra cứu chunkBy(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, chunkby]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# chunkBy()

## Bản chất

`chunkBy()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$groups = collect(['a', 'a', 'b', 'b', 'a'])
    ->chunkBy(fn (string $value) => $value)
    ->all();
// Output: [['a', 'a'], ['b', 'b'], ['a']]
```

**Bản chất.** `chunkBy()` cắt tại điểm key liền kề thay đổi. Nó khác `groupBy()` ở chỗ không gom hai đoạn cùng key nếu chúng bị ngăn bởi key khác.

**Khi dùng.** Dùng cho log/event stream đã được sắp xếp hoặc dữ liệu cần giữ các run liên tiếp. Dùng `groupBy()` nếu mục tiêu là gom toàn bộ occurrence theo key.

> [!NOTE]
> `chunkBy()` không tự sort input; cùng một key xuất hiện ở hai đoạn sẽ tạo hai chunk khác nhau.

## Khi dùng

Dùng cho log/event stream đã được sắp xếp hoặc dữ liệu cần giữ các run liên tiếp. Dùng `groupBy()` nếu mục tiêu là gom toàn bộ occurrence theo key.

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
