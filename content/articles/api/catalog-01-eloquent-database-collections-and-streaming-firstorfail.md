---
id: catalog-01-eloquent-database-collections-and-streaming-firstorfail
title: firstOrFail()
summary: "Tra cứu firstOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, firstorfail]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# firstOrFail()

## Bản chất

`firstOrFail()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Chọn đúng nơi chạy phép biến đổi / Tra cứu đúng một phần tử**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$matching = collect($alreadyLoaded)->firstOrFail(
    fn (array $row) => $row['active'] === true,
);
// Output: item đầu tiên match; thiếu item ném ItemNotFoundException.
```

**Bản chất.** Collection `firstOrFail()` chỉ assert có ít nhất một item match; nó không assert chỉ có một item.

**Khi dùng.** Dùng khi thiếu item là lỗi của pipeline in-memory; không dùng để thay query-level 404 nếu tập chưa được load đúng scope.

> [!NOTE]
> `Collection::firstOrFail()` fail trên tập in-memory và có exception semantics khác Eloquent; chỉ dùng nó sau khi query boundary đã load đúng scope.

## Khi dùng

Dùng khi thiếu item là lỗi của pipeline in-memory; không dùng để thay query-level 404 nếu tập chưa được load đúng scope.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Chọn đúng nơi chạy phép biến đổi / Tra cứu đúng một phần tử**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
