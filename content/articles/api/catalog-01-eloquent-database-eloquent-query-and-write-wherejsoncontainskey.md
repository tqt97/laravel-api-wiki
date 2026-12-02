---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherejsoncontainskey
title: whereJsonContainsKey()
summary: "Tra cứu whereJsonContainsKey(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherejsoncontainskey]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereJsonContainsKey()

## Bản chất

`whereJsonContainsKey()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereJsonContainsKey('metadata->shipping')
    ->whereJsonLength('metadata->items', '>', 0)
    ->get();
// Output: row có path shipping và mảng items không rỗng; không hydrate JSON vào PHP để kiểm tra.
```

**Bản chất.** `whereJsonContainsKey()` kiểm tra sự tồn tại của path, còn `whereJsonLength()` kiểm tra độ dài JSON array/object theo operator. Cả hai phân biệt “path thiếu” với một số dạng `null` theo khả năng biểu đạt của driver.

**Khi dùng.** Dùng cho predicate cấu trúc trước khi đọc payload; dùng validation/schema riêng nếu cần bảo đảm nhiều field và kiểu lồng nhau.

> [!NOTE]
> Negative case phải bao gồm path thiếu, path có `null`, array rỗng và array có phần tử. Nếu nghiệp vụ cần invariant bền vững, JSON predicate không thay database constraint/domain validation.

## Khi dùng

Dùng cho predicate cấu trúc trước khi đọc payload; dùng validation/schema riêng nếu cần bảo đảm nhiều field và kiểu lồng nhau.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
