---
id: catalog-01-eloquent-database-collections-and-streaming-mapwithkeys-callback
title: mapWithKeys($callback)
summary: "Tra cứu mapWithKeys($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, mapwithkeys-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# mapWithKeys($callback)

## Bản chất

`mapWithKeys($callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$totals = collect($orders)->mapWithKeys(
    fn (Order $order) => [$order->id => $order->total_minor],
);
// Output: mỗi callback trả một cặp key/value; key trùng sẽ ghi đè.
```

**Bản chất.** `mapWithKeys()` vừa transform vừa định nghĩa key, khác `map()` ở shape output.

**Khi dùng.** Dùng để dựng dictionary rõ ràng; nếu duplicate key là lỗi, kiểm tra trước hoặc dùng aggregate/group.

> [!NOTE]
> Callback trả nhiều cặp hoặc trả shape không phải một associative pair sẽ làm output sai; kiểm tra duplicate key nếu key có ý nghĩa identity.

## Khi dùng

Dùng để dựng dictionary rõ ràng; nếu duplicate key là lỗi, kiểm tra trước hoặc dùng aggregate/group.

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
