---
id: catalog-01-eloquent-database-eloquent-query-and-write-value-column
title: value('column')
summary: "Tra cứu value('column'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, value-column]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# value('column')

## Bản chất

`value('column')` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$email = User::query()->whereKey($id)->value('email');
// Output: string|null; chỉ lấy một scalar từ row đầu.
```

**Bản chất.** `value()` chọn một scalar từ hàng đầu tiên của projection. Nó không bảo đảm có đúng một hàng; nếu predicate match nhiều hàng thì thứ tự query quyết định giá trị trả về.

**Khi dùng.** Dùng khi chỉ cần một scalar cho decision; nếu cần nhiều field, select một projection thay vì lặp value.

> [!NOTE]
> `value()` lấy cột của row đầu; nếu nhiều row hợp lệ nhưng thứ tự không rõ, output không deterministic.

## Khi dùng

Dùng khi chỉ cần một scalar cho decision; nếu cần nhiều field, select một projection thay vì lặp value.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
