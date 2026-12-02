---
id: catalog-01-eloquent-database-eloquent-query-and-write-findorfail
title: findOrFail()
summary: "Tra cứu findOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, findorfail]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail, catalog-01-eloquent-database-eloquent-query-and-write-sole]
updated: 2026-12-02
---
# findOrFail()

## Bản chất

`findOrFail()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Bảng tổng quan API / `find()` và `findOrFail()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()->findOrFail($id);
// Output: User; thiếu id ném ModelNotFoundException để HTTP layer có thể trả 404.
```

**Bản chất.** `findOrFail()` cùng lookup primary key nhưng chuyển missing thành `ModelNotFoundException`; nó không kiểm tra quyền hoặc uniqueness ngoài primary key.

**Khi dùng.** Dùng ở boundary mà missing phải trở thành exception/404; scope authorization trước khi gọi.



`findOrFail` chỉ biểu đạt trường hợp không tìm thấy. Connection errors, constraint errors vẫn là loại lỗi khác.

> [!NOTE]
> `ModelNotFoundException` không có nghĩa là user được phép truy cập; policy/tenant scope phải chạy trước.

## Khi dùng

Dùng ở boundary mà missing phải trở thành exception/404; scope authorization trước khi gọi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)
- [sole()](./catalog-01-eloquent-database-eloquent-query-and-write-sole)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Bảng tổng quan API / `find()` và `findOrFail()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
