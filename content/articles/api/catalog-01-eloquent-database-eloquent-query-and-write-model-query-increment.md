---
id: catalog-01-eloquent-database-eloquent-query-and-write-model-query-increment
title: Model::query()->increment()
summary: "Tra cứu Model::query()->increment(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-query-increment]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# Model::query()->increment()

## Bản chất

`Model::query()->increment()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = Product::query()->whereKey($id)->increment('reserved', $quantity);
// Output: số row cập nhật; không hydrate từng Product.
```

**Bản chất.** Builder `increment()` cập nhật trực tiếp các row match bằng SQL; không hydrate và không chạy event từng model.

**Khi dùng.** Dùng cho counter nhiều row hoặc điều kiện query; nếu cần event/cast từng model phải dùng instance path.

> [!NOTE]
> Builder increment không hydrate từng model và không chạy observer; không dùng nếu audit phụ thuộc model event.

## Khi dùng

Dùng cho counter nhiều row hoặc điều kiện query; nếu cần event/cast từng model phải dùng instance path.

## Khi không dùng

> [!NOTE] > Builder increment không hydrate từng model và không chạy observer; không dùng nếu audit phụ thuộc model event.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
