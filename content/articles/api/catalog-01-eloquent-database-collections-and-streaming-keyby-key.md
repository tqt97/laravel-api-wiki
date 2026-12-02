---
id: catalog-01-eloquent-database-collections-and-streaming-keyby-key
title: keyBy($key)
summary: "Tra cứu keyBy($key): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, keyby-key]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# keyBy($key)

## Bản chất

`keyBy($key)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ordersById = collect($orders)->keyBy('id');
// Output: map có key là id; nếu trùng key, item sau ghi đè item trước.
```

**Bản chất.** `keyBy()` tạo lookup map, không group các item cùng key. Duplicate key bị mất dấu nếu caller không kiểm tra trước.

**Khi dùng.** Dùng cho lookup O(1) trong tập đã load; dùng `groupBy()` nếu cần giữ mọi item có cùng key.

> [!NOTE]
> Nếu key là business identity, assertion phải phát hiện duplicate trước khi biến thành map; `keyBy()` tự giữ item sau cùng nên có thể che mất dữ liệu trùng. Unique index ở DB mới bảo vệ invariant giữa nhiều request.

## Khi dùng

Dùng cho lookup O(1) trong tập đã load; dùng `groupBy()` nếu cần giữ mọi item có cùng key.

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
