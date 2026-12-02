---
id: catalog-01-eloquent-database-eloquent-query-and-write-solevalue-column
title: soleValue($column)
summary: "Tra cứu soleValue($column): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, solevalue-column]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# soleValue($column)

## Bản chất

`soleValue($column)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Transaction duration và query inspection / Scalar `OrFail` và callback fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$tokenId = Invite::query()->where('code', $code)->soleValue('id');
// Output: một scalar id; 0 hoặc từ 1 row đều là lỗi cardinality.
```

**Bản chất.** `soleValue()` project scalar nhưng yêu cầu query có đúng một row; thiếu hoặc duplicate đều là lỗi cardinality.

**Khi dùng.** Bắt buộc đúng một kết quả; duplicate cũng là lỗi.

> [!NOTE]
> `soleValue()` phát hiện duplicate ở thời điểm đọc; tính đúng đắn lâu dài vẫn phải được bảo vệ bằng unique index.

## Khi dùng

Bắt buộc đúng một kết quả; duplicate cũng là lỗi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Transaction duration và query inspection / Scalar `OrFail` và callback fallback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
