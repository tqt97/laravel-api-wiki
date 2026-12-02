---
id: catalog-01-eloquent-database-collections-and-streaming-ensure
title: ensure()
summary: "Tra cứu ensure(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, ensure]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# ensure()

## Bản chất

`ensure()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **`chunkById` khác offset chunk / Bộ lọc nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = collect($models)->ensure(Order::class);
// Output: Collection được type-check; item sai type ném UnexpectedValueException.
```

**Bản chất.** `ensure()` là assertion runtime trên item hiện có, không validate request và không kiểm tra type bên trong array payload.

**Khi dùng.** Dùng sau hydration/factory để bắt lỗi programming sớm; validate input trước đó bằng Validator.

> [!NOTE]
> `ensure()` chỉ kiểm tra type của item đang có; Collection rỗng vẫn pass, nên invariant “phải có item” cần `isNotEmpty()` hoặc `sole()` riêng.

## Khi dùng

Dùng sau hydration/factory để bắt lỗi programming sớm; validate input trước đó bằng Validator.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **`chunkById` khác offset chunk / Bộ lọc nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
