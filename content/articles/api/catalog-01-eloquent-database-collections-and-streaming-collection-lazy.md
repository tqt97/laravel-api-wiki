---
id: catalog-01-eloquent-database-collections-and-streaming-collection-lazy
title: Collection::lazy()
summary: "Tra cứu Collection::lazy(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, collection-lazy]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# Collection::lazy()

## Bản chất

`Collection::lazy()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()->get()->lazy()->take(100);
// Output: lazy các bước sau, nhưng get() đã materialize toàn bộ orders trước đó.
```

**Bản chất.** `Collection::lazy()` bọc Collection đã có thành LazyCollection; nó không hoàn tác memory cost của `get()`.

**Khi dùng.** Dùng để trì hoãn transform cho đến khi consumer thực sự duyệt; với DB lớn, đo peak memory và chuyển sang `cursor()`/`lazy()` trên Builder nếu collection đã materialize gây OOM.

> [!NOTE]
> `Collection::lazy()` chỉ trì hoãn iteration trên dữ liệu đã có; `collect($query->get())->lazy()` vẫn trả toàn bộ row về memory trước. Hãy đo peak memory và query count để phân biệt nó với `cursor()`/`lazyById()`.

## Khi dùng

Dùng để trì hoãn transform cho đến khi consumer thực sự duyệt; với DB lớn, đo peak memory và chuyển sang `cursor()`/`lazy()` trên Builder nếu collection đã materialize gây OOM.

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
