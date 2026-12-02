---
id: catalog-01-eloquent-database-eloquent-query-and-write-updateorcreate
title: updateOrCreate()
summary: "Tra cứu updateOrCreate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, updateorcreate]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# updateOrCreate()

## Bản chất

`updateOrCreate()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$profile = Profile::query()->updateOrCreate(
    ['user_id' => $userId],
    ['display_name' => $name],
);
// Output: Profile đã persisted; đường đi Eloquent có thể phát model events.
```

**Bản chất.** `updateOrCreate()` đọc theo attributes rồi update hoặc insert; nó trả model nhưng không nên được xem là một statement atomic chống race.

**Khi dùng.** Dùng khi muốn trả model đã persist và chạy lifecycle Eloquent; không coi đây là một SQL upsert atomic.

> [!NOTE]
> Giá trị trả về là model nhưng thao tác không phải phép kiểm tra-ghi atomic cho mọi driver; bảo vệ key ở database.

## Khi dùng

Dùng khi muốn trả model đã persist và chạy lifecycle Eloquent; không coi đây là một SQL upsert atomic.

## Khi không dùng

``` **Bản chất.** `updateOrCreate()` đọc theo attributes rồi update hoặc insert; nó trả model nhưng không nên được xem là một statement atomic chống race.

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
