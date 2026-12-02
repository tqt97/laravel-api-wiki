---
id: catalog-01-eloquent-database-eloquent-query-and-write-whereintegernotinraw
title: whereIntegerNotInRaw()
summary: "Tra cứu whereIntegerNotInRaw(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, whereintegernotinraw]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereIntegerNotInRaw()

## Bản chất

`whereIntegerNotInRaw()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereValueBetween($amount, ['min_amount', 'max_amount'])
    ->whereIntegerInRaw('id', array_map('intval', $ids))
    ->get();
// Output: amount nằm trong khoảng hai cột; id list được đưa vào SQL dưới dạng integer literal.
```

**Bản chất.** `whereValueBetween()` so một value với hai cột của từng row, khác `whereBetween()` so một cột với hai literal. `whereIntegerInRaw()` giảm binding count nhưng vẫn tạo SQL dài.

**Khi dùng.** Dùng khi cột biên nằm trên cùng row hoặc integer list đã được validate; với list lớn, cân nhắc join staging table/subquery và đo plan.


`whereValueBetween(value, [minColumn, maxColumn])`/`whereValueNotBetween` đảo hướng so sánh so với `whereBetween(column, [lower, upper])`; `whereBetweenColumns` so cột bên trái với hai cột trên cùng row. `BETWEEN` bao gồm hai biên; nếu cần biên mở, viết `>`/`<` tường minh. `NOT BETWEEN` với một ngưỡng null không tự thành true; tên cột phải cố định/allowlist.

> [!NOTE]
> Không dùng `*InRaw` với chuỗi chưa validate và không suy ra `NOT BETWEEN` xử lý `NULL` như “ngoài khoảng”; cả hai trường hợp cần assertion riêng trên driver mục tiêu.

## Khi dùng

Dùng khi cột biên nằm trên cùng row hoặc integer list đã được validate; với list lớn, cân nhắc join staging table/subquery và đo plan.

## Khi không dùng

> [!NOTE] > Không dùng `*InRaw` với chuỗi chưa validate và không suy ra `NOT BETWEEN` xử lý `NULL` như “ngoài khoảng”; cả hai trường hợp cần assertion riêng trên driver mục tiêu.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
