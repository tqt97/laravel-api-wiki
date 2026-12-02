---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherevaluenotbetween
title: whereValueNotBetween()
summary: "Tra cứu whereValueNotBetween(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherevaluenotbetween]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereValueNotBetween()

## Bản chất

`whereValueNotBetween()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereValueNotBetween($amount, ['min_amount', 'max_amount'])
    ->get();
// Output: amount nằm ngoài khoảng hai cột; NULL ở một biên có thể làm predicate thành UNKNOWN.
```

**Bản chất.** `whereValueNotBetween()` là phủ định của so sánh value với hai column trên cùng row, khác `whereNotBetween()` vốn so một column với hai literal. `NOT BETWEEN` vẫn chịu SQL three-valued logic.

**Khi dùng.** Dùng để tìm giá trị ngoài range lưu trên row; dùng `>`/`<` tường minh nếu cần kiểm soát biên mở hoặc xử lý NULL theo business rule.

> [!IMPORTANT]
> Assertion phải bao gồm value đúng biên, thấp hơn, cao hơn và row có min/max NULL. Nếu NULL phải được coi là “không giới hạn”, biểu đạt điều kiện đó riêng thay vì dựa vào `NOT BETWEEN`.

`whereIntegerInRaw`/`whereIntegerNotInRaw` giảm memory bindings cho danh sách integer lớn bằng cách đưa integer literals vào SQL thay vì tạo binding cho từng phần tử. Chỉ dùng với input đã được xác thực/chuyển thành integer; không truyền chuỗi tùy ý hoặc giá trị decimal. Nó không làm `IN` list miễn phí: SQL vẫn dài, parse tốn CPU, có giới hạn engine và có thể tạo query plan kém; với danh sách rất lớn, cân nhắc join bảng tạm/values table hoặc subquery.

> [!WARNING]
> Chỉ truyền integer đã validate/cast; không dùng API `*InRaw` để ghép chuỗi input tùy ý vào SQL.

## Khi dùng

Dùng để tìm giá trị ngoài range lưu trên row; dùng `>`/`<` tường minh nếu cần kiểm soát biên mở hoặc xử lý NULL theo business rule.

## Khi không dùng

> [!WARNING] > Chỉ truyền integer đã validate/cast; không dùng API `*InRaw` để ghép chuỗi input tùy ý vào SQL.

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
