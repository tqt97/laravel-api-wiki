---
id: catalog-01-eloquent-database-eloquent-query-and-write-incrementeach
title: incrementEach()
summary: "Tra cứu incrementEach(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, incrementeach]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# incrementEach()

## Bản chất

`incrementEach()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = User::query()
    ->whereIn('id', $ids)
    ->incrementEach(['login_count' => 1]);
// Output: affected-row count; bulk SQL không hydrate từng User và không phát observer từng model.
```

**Bản chất.** `incrementEach()` cập nhật nhiều cột counter trên các row match trong một bulk operation; nó không phải persistence path của từng instance.

**Khi dùng.** Dùng khi cần tăng nhiều counter cùng lúc và caller không cần model events/casts/accessor từng row.

> [!NOTE]
> Bulk increment vẫn có thể vượt lower/upper bound; dùng predicate/check constraint và kiểm tra affected rows để phát hiện row không match.

## Khi dùng

Dùng khi cần tăng nhiều counter cùng lúc và caller không cần model events/casts/accessor từng row.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
