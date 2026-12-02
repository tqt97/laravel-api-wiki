---
id: catalog-01-eloquent-database-eloquent-query-and-write-upsert
title: upsert()
summary: "Tra cứu upsert(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, upsert]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# upsert()

## Bản chất

`upsert()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = DB::table('profiles')->upsert(
    [['user_id' => $userId, 'display_name' => $name]],
    ['user_id'],
    ['display_name'],
);
// Output: số row database xử lý; không trả collection model và không chạy event từng model.
```

**Bản chất.** `upsert()` gửi bulk conflict statement xuống database; không hydrate model và không phát lifecycle event từng row.

**Khi dùng.** Dùng khi conflict key đã được database bảo vệ và payload có thể đi qua bulk SQL; phát event/audit riêng nếu domain cần.



`upsert` cần unique index tương ứng với cặp conflict key; `uniqueBy` không tự tạo constraint. Trên MySQL/MariaDB, driver bỏ qua danh sách `uniqueBy` khi xác định conflict và dùng mọi primary/unique index của bảng; vì vậy một unique index khác cũng có thể làm row conflict ngoài business key dự kiến. Laravel 13 yêu cầu `uniqueBy` không rỗng nhưng vẫn không thể ép MySQL dùng riêng danh sách đó. Dùng Query Builder khi muốn bulk SQL thô hơn; dùng Eloquent Builder nếu cần semantics timestamps/unique IDs theo model. Cả hai đều không phát lifecycle event cho từng model.

> [!NOTE]
> `upsert()` bỏ qua model event/cast lifecycle; audit, cache và search sync phải có đường riêng.

Laravel 13 còn có hai counter API hữu ích:

## Khi dùng

Dùng khi conflict key đã được database bảo vệ và payload có thể đi qua bulk SQL; phát event/audit riêng nếu domain cần.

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
