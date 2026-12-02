---
id: catalog-01-eloquent-database-collections-and-streaming-all
title: all()
summary: "Tra cứu all(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, all]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# all()

## Bản chất

`all()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **`chunkById` khác offset chunk / Bộ lọc nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()->get()->all();
// Output: array chứa toàn bộ item của Collection; không phải query lazy.
```

**Bản chất.** `all()` trên Collection trả array nội bộ; nó thường làm mất fluent Collection API và vẫn giữ toàn bộ memory.

**Khi dùng.** Dùng ở boundary cần array cụ thể; nếu consumer hỗ trợ Collection, giữ Collection để tránh convert sớm.

> [!NOTE]
> `all()` trả array nội bộ và materialize toàn bộ input; với 100.000 item, test phải kiểm soát peak memory hoặc chuyển boundary sang `LazyCollection`/cursor thay vì truyền một array không giới hạn.

- Muốn chỉ giữ item đầu tiên trùng key: `unique()` / `uniqueStrict()`; đây là dedup trong memory, không enforce DB uniqueness.
- Muốn lookup map: `keyBy()`; chỉ dùng khi key duplicate đã được xử lý có chủ ý.
- Muốn test shape của collection: `ensure()`; đầu vào HTTP vẫn phải validate bằng Validator.
- Muốn xử lý theo cửa sổ: `sliding()`; kiểm soát kích thước window và memory.
- Muốn tránh query DB: xác nhận object là Collection chứ không phải Builder; gọi `get()`/`all()` có thể materialize.

## Khi dùng

Dùng ở boundary cần array cụ thể; nếu consumer hỗ trợ Collection, giữ Collection để tránh convert sớm.

## Khi không dùng

- Muốn tránh query DB: xác nhận object là Collection chứ không phải Builder; gọi `get()`/`all()` có thể materialize.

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
