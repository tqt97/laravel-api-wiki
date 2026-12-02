---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherejsoncontains
title: whereJsonContains()
summary: "Tra cứu whereJsonContains(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherejsoncontains]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereJsonContains()

## Bản chất

`whereJsonContains()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$orders = Order::query()
    ->whereJsonContains('metadata->channels', 'mobile')
    ->get();
// Output: chỉ lấy row có giá trị mobile trong JSON path; semantics phụ thuộc grammar/driver.
```

**Bản chất.** `whereJsonContains()` tạo JSON containment predicate ở database, thay vì hydrate toàn bộ JSON rồi lọc bằng PHP. Path, array/object semantics và khả năng dùng index phụ thuộc engine.

**Khi dùng.** Dùng cho JSON field có schema ổn định và query pattern đã được index/benchmark; dùng column chuẩn hóa hoặc full-text/search index nếu filter trở thành access path chính.

> [!IMPORTANT]
> Test riêng scalar, array, missing path và JSON `null`. Hai driver có thể trả kết quả khác cho cùng JSON shape; không coi passing trên SQLite là bằng chứng cho MySQL/PostgreSQL.

## Khi dùng

Dùng cho JSON field có schema ổn định và query pattern đã được index/benchmark; dùng column chuẩn hóa hoặc full-text/search index nếu filter trở thành access path chính.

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
