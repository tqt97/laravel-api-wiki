---
id: catalog-01-eloquent-database-collections-and-streaming-pipe-callback
title: pipe($callback)
summary: "Tra cứu pipe($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, pipe-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# pipe($callback)

## Bản chất

`pipe($callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$summary = collect($orders)->pipe(
    fn (Collection $orders) => $orders->groupBy('status')->map->count(),
);
// Output: callback nhận toàn Collection và có thể trả về kiểu khác Collection.
```

**Bản chất.** `pipe()` chuyển collection vào một callback và trả nguyên kết quả callback, khác method chain luôn kỳ vọng Collection.

**Khi dùng.** Dùng để đặt ranh giới giữa collection pipeline và projector/domain function; tránh callback có side effect ẩn.

> [!NOTE]
> `pipe()` có thể trả scalar, DTO hoặc response; sau ranh giới này không được mặc định rằng fluent Collection API vẫn còn.

## Khi dùng

Dùng để đặt ranh giới giữa collection pipeline và projector/domain function; tránh callback có side effect ẩn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
