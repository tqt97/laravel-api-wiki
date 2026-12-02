---
id: catalog-01-eloquent-database-eloquent-query-and-write-selectraw
title: selectRaw()
summary: "Tra cứu selectRaw(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, selectraw]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# selectRaw()

## Bản chất

`selectRaw()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereRaw('total_minor > ?', [$minimum])
    ->selectRaw('status, SUM(total_minor) AS total_minor_sum')
    ->groupBy('status')
    ->get();
// Output: expression raw nhận binding cho value; identifier và SQL fragment vẫn do code kiểm soát.
```

**Bản chất.** `whereRaw()`/`selectRaw()` chèn expression SQL vào Builder và cho phép bindings cho value. PDO không bind tên column/table, direction hoặc fragment SQL.

**Khi dùng.** Dùng khi grammar không biểu đạt được expression cần thiết và query plan đã được review; ưu tiên Builder API khi đủ khả năng để giữ portability.

> [!WARNING]
> Không nối input user vào raw fragment hoặc identifier. Map dynamic column/direction qua allowlist; test SQL injection, null semantics và plan regression riêng.

## Khi dùng

Dùng khi grammar không biểu đạt được expression cần thiết và query plan đã được review; ưu tiên Builder API khi đủ khả năng để giữ portability.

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
