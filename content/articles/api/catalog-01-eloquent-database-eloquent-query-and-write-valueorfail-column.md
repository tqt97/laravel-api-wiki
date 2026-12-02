---
id: catalog-01-eloquent-database-eloquent-query-and-write-valueorfail-column
title: valueOrFail($column)
summary: "Tra cứu valueOrFail($column): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, valueorfail-column]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# valueOrFail($column)

## Bản chất

`valueOrFail($column)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Transaction duration và query inspection / Scalar `OrFail` và callback fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$name = User::query()->whereKey($id)->valueOrFail('name');
// Output: scalar name; thiếu row ném ModelNotFoundException.
```

**Bản chất.** `valueOrFail()` project một scalar từ row đầu và fail khi không có row; duplicate vẫn không bị phát hiện.

**Khi dùng.** Thiếu dữ liệu sẽ ném exception; dùng khi boundary cần fail rõ.

> [!NOTE]
> `valueOrFail()` lấy scalar của row đầu; nó không kiểm tra duplicate như `soleValue()` và không hydrate `User`.

## Khi dùng

Thiếu dữ liệu sẽ ném exception; dùng khi boundary cần fail rõ.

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
