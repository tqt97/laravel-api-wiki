---
id: catalog-01-eloquent-database-collections-and-streaming-partition-callback
title: partition($callback)
summary: "Tra cứu partition($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, partition-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# partition($callback)

## Bản chất

`partition($callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
[$paid, $other] = collect($orders)->partition(
    fn (Order $order) => $order->status === 'paid',
);
// Output: hai Collection giữ nguyên item; paid chứa item callback trả true.
```

**Bản chất.** `partition()` trả đúng hai Collection theo predicate, khác `filter()` ở chỗ giữ cả nhánh true và false.

**Khi dùng.** Dùng khi cả hai nhánh cần dùng lại cùng collection đã materialize. Nếu dataset vượt memory budget, chuyển predicate xuống SQL hoặc stream; `partition()` không làm giảm số row đã đọc từ DB.

> [!NOTE]
> Callback phải chạy đúng một lần trên từng item đã materialize và hai partition phải chứa đủ tổng số item ban đầu. `partition()` không giảm số row database đã đọc; muốn giảm input phải lọc ở Builder trước.

## Khi dùng

Dùng khi cả hai nhánh cần dùng lại cùng collection đã materialize. Nếu dataset vượt memory budget, chuyển predicate xuống SQL hoặc stream; `partition()` không làm giảm số row đã đọc từ DB.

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
