---
id: catalog-01-eloquent-database-collections-and-streaming-lazybyid-size-column-alias
title: lazyById($size, $column, $alias)
summary: "Tra cứu lazyById($size, $column, $alias): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lazybyid-size-column-alias]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# lazyById($size, $column, $alias)

## Bản chất

`lazyById($size, $column, $alias)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()->where('status', 'pending')->lazyById(500);
$orders->each(fn (Order $order) => $order->update(['status' => 'processed']));
// Output: các batch tiến theo key, phù hợp hơn offset khi đang update rows.
```

**Bản chất.** `lazyById()` chia query theo khóa và yield dần; key cần ổn định, indexed và điều kiện OR phải được group.

**Khi dùng.** Dùng cho scan/update lớn; không coi nó là snapshot transaction và không update cursor column tùy tiện.

> [!NOTE]
> Nếu callback thay đổi chính cursor column hoặc key không có index, batch có thể bỏ sót row hoặc quét lặp; chọn cột cursor bất biến.

## Khi dùng

Dùng cho scan/update lớn; không coi nó là snapshot transaction và không update cursor column tùy tiện.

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
