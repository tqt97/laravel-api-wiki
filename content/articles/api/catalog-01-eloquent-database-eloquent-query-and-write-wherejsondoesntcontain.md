---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherejsondoesntcontain
title: whereJsonDoesntContain()
summary: "Tra cứu whereJsonDoesntContain(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherejsondoesntcontain]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereJsonDoesntContain()

## Bản chất

`whereJsonDoesntContain()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereJsonDoesntContain('metadata->channels', 'mobile')
    ->get();
// Output: loại row JSON chứa mobile; path thiếu và JSON null cần được kiểm tra theo three-valued/driver semantics.
```

**Bản chất.** `whereJsonDoesntContain()` phủ định JSON containment predicate của `whereJsonContains()`. Missing path, `null`, array và object có thể không giống nhau giữa database grammar.

**Khi dùng.** Dùng cho exclusion filter khi đã chốt semantics missing/null; nếu “không có key” là trạng thái hợp lệ riêng, kết hợp predicate key/null tường minh.

> [!NOTE]
> Test tối thiểu phải có row chứa value, row không chứa, path thiếu và JSON `null`; đừng suy ra `NOT contains` đồng nghĩa “mọi row không có key”.

## Khi dùng

Dùng cho exclusion filter khi đã chốt semantics missing/null; nếu “không có key” là trạng thái hợp lệ riêng, kết hợp predicate key/null tường minh.

## Khi không dùng

> [!NOTE] > Test tối thiểu phải có row chứa value, row không chứa, path thiếu và JSON `null`; đừng suy ra `NOT contains` đồng nghĩa “mọi row không có key”.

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
