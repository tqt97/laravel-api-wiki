---
id: catalog-01-eloquent-database-eloquent-query-and-write-find
title: find()
summary: "Tra cứu find(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, find]
related: [catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail, catalog-01-eloquent-database-eloquent-query-and-write-sole]
updated: 2026-12-02
---
# find()

## Bản chất

`find()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Bảng tổng quan API / `find()` và `findOrFail()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()->find($id);
// Output: User|null; không có row trả null, không ném exception.
```

**Bản chất.** `find()` dùng primary key và trả `Model|null`; không có row là dữ liệu bình thường, không phải exception.

**Khi dùng.** Dùng khi missing là kết quả hợp lệ của lookup; nếu endpoint bắt buộc resource, chọn findOrFail() và scope tenant trước đó.

> [!NOTE]
> `find()` chỉ dùng primary key; test tenant khác hoặc row soft-deleted để chứng minh việc thêm scope trước terminal lookup là bắt buộc. Record tồn tại không đồng nghĩa caller được phép đọc.

## Khi dùng

Dùng khi missing là kết quả hợp lệ của lookup; nếu endpoint bắt buộc resource, chọn findOrFail() và scope tenant trước đó.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)
- [sole()](./catalog-01-eloquent-database-eloquent-query-and-write-sole)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Bảng tổng quan API / `find()` và `findOrFail()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
