---
id: catalog-01-eloquent-database-collections-and-streaming-lazycollection-make-generator
title: LazyCollection::make($generator)
summary: "Tra cứu LazyCollection::make($generator): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lazycollection-make-generator]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# LazyCollection::make($generator)

## Bản chất

`LazyCollection::make($generator)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rows = LazyCollection::make(fn () => yield from readCsv($path));
$rows->each($consume);
// Output: source chỉ được consume khi each() iterate.
```

**Bản chất.** `make()` bọc iterable/generator thành lazy pipeline, nên source lifecycle và replay behavior thuộc callback.

**Khi dùng.** Dùng cho file/stream tự sinh; đóng resource và tránh callback có side effect không idempotent.

> [!NOTE]
> Generator có thể giữ file handle, cursor hoặc state một lần đọc; retry/iterate lại phải định nghĩa lifecycle và khả năng mở lại source.

## Khi dùng

Dùng cho file/stream tự sinh; đóng resource và tránh callback có side effect không idempotent.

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
