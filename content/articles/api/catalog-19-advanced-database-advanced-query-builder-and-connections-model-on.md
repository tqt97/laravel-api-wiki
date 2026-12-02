---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-model-on
title: Model::on()
summary: "Tra cứu Model::on(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, model-on]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# Model::on()

## Bản chất

`Model::on()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Raw SQL và bindings / Connection ownership**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order = Order::on('archive')
    ->whereKey($orderId)
    ->firstOrFail();

// Output: model được hydrate từ archive connection; các thao tác save tiếp theo cần kiểm soát connection ownership.
```

**Bản chất.** `on()` tạo Eloquent query trên connection đã chọn và vẫn giữ model behavior/cast/scope của Eloquent. Hydrated model có thể mang connection đó cho thao tác persistence tiếp theo.

**Khi dùng.** Dùng khi model thực sự thuộc data store đó. Không trộn model từ archive với relation/query mặc định nếu chưa xác định connection; kiểm tra tenant, read-only policy và write prohibition.

> [!IMPORTANT]
> Test `save()`, relation load và queued serialization sau `Model::on()`. Model hydrate từ archive không được vô tình ghi về default writer hoặc load relation từ store khác.

## Khi dùng

Dùng khi model thực sự thuộc data store đó. Không trộn model từ archive với relation/query mặc định nếu chưa xác định connection; kiểm tra tenant, read-only policy và write prohibition.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Raw SQL và bindings / Connection ownership**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
