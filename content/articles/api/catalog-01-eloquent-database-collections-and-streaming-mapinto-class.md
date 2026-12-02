---
id: catalog-01-eloquent-database-collections-and-streaming-mapinto-class
title: mapInto($class)
summary: "Tra cứu mapInto($class): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, mapinto-class]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# mapInto($class)

## Bản chất

`mapInto($class)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$commands = collect($rows)->mapInto(CreateOrderData::class);
// Output: mỗi item được truyền vào constructor của CreateOrderData.
```

**Bản chất.** `mapInto()` biến từng item thành instance của class đích; constructor là contract runtime của phép biến đổi.

**Khi dùng.** Dùng cho DTO/value object có constructor ổn định; validation input nên diễn ra trước khi map.

> [!NOTE]
> Constructor throw ở một item sẽ dừng toàn bộ pipeline; không dùng cho input chưa được kiểm soát.

## Khi dùng

Dùng cho DTO/value object có constructor ổn định; validation input nên diễn ra trước khi map.

## Khi không dùng

> [!NOTE] > Constructor throw ở một item sẽ dừng toàn bộ pipeline; không dùng cho input chưa được kiểm soát.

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
