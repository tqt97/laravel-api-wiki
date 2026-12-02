---
id: catalog-01-eloquent-database-eloquent-query-and-write-doesntexist
title: doesntExist()
summary: "Tra cứu doesntExist(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, doesntexist]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# doesntExist()

## Bản chất

`doesntExist()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$none = User::query()->where('active', true)->doesntExist();
// Output: true khi không có row thỏa predicate.
```

**Bản chất.** `doesntExist()` là phủ định của existence check trên snapshot hiện tại. Kết quả `true` không khóa khoảng trống và không biến điều kiện “chưa tồn tại” thành invariant chống race.

**Khi dùng.** Dùng làm negative guard; nếu ngay sau đó có insert/update cạnh tranh, dựa vào constraint/transaction thay vì boolean.

> [!NOTE]
> `doesntExist()` không khóa khoảng trống; concurrent insert có thể làm kết quả boolean stale trước write kế tiếp.

## Khi dùng

Dùng làm negative guard; nếu ngay sau đó có insert/update cạnh tranh, dựa vào constraint/transaction thay vì boolean.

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
