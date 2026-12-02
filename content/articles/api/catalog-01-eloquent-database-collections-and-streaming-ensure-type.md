---
id: catalog-01-eloquent-database-collections-and-streaming-ensure-type
title: ensure($type)
summary: "Tra cứu ensure($type): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, ensure-type]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# ensure($type)

## Bản chất

`ensure($type)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = collect($models)->ensure(User::class);
// Output: trả Collection sau khi assert mọi item là User; sai type ném UnexpectedValueException.
```

**Bản chất.** `ensure()` là runtime type assertion cho collection, không phải HTTP validation hay schema enforcement.

**Khi dùng.** Dùng sau boundary đã tạo object; không dùng để tin tưởng payload client mà chưa validate.

> [!NOTE]
> Với collection rỗng, `ensure()` vẫn pass vì không có item để kiểm tra. Nếu invariant yêu cầu phải có dữ liệu, ghép `isNotEmpty()`/`sole()` và viết test riêng cho input rỗng.

## Khi dùng

Dùng sau boundary đã tạo object; không dùng để tin tưởng payload client mà chưa validate.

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
