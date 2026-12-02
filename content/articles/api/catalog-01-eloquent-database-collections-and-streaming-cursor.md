---
id: catalog-01-eloquent-database-collections-and-streaming-cursor
title: cursor()
summary: "Tra cứu cursor(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, cursor]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# cursor()

## Bản chất

`cursor()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()->where('status', 'pending')->cursor();
foreach ($orders as $order) {
    process($order);
}
// Output: model được yield tuần tự từ một query; relations lazy trong loop có thể tạo N+1.
```

**Bản chất.** `cursor()` dùng LazyCollection để hydrate từng model và không eager load relations. PDO/driver có thể buffering nên cần đo trên topology thật.

**Khi dùng.** Dùng cho scan read-only tuần tự không cần eager load. Nếu cần relation eager load, update/delete cùng tập hoặc checkpoint/resume, chọn `lazyById()` thay vì `cursor()`.

> [!NOTE]
> Truy cập relation trong vòng lặp `cursor()` phải giữ query count ở mức dự kiến; nếu mỗi model phát thêm query, đó là N+1. Khi cần eager load theo batch, chuyển sang `lazy()`/`lazyById()` và đo memory trên driver thật.

## Khi dùng

Dùng cho scan read-only tuần tự không cần eager load. Nếu cần relation eager load, update/delete cùng tập hoặc checkpoint/resume, chọn `lazyById()` thay vì `cursor()`.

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
