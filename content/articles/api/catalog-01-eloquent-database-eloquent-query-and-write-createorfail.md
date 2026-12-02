---
id: catalog-01-eloquent-database-eloquent-query-and-write-createorfail
title: createOrFail()
summary: "Tra cứu createOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, createorfail]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# createOrFail()

## Bản chất

`createOrFail()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// Không có lời gọi Laravel chuẩn tương ứng:
$user = User::createOrFail(['name' => $name]);
// Output: lỗi method not found nếu ứng dụng không tự định nghĩa macro/method này.
```

**Bản chất.** `createOrFail()` không phải API chuẩn của Eloquent Model/Builder trong Laravel 13. Tên này chỉ có ý nghĩa nếu codebase tự định nghĩa macro, trait hoặc wrapper riêng.

**Khi dùng.** Không dùng tên này trong tài liệu/framework contract; nếu project có wrapper, phải dẫn link tới implementation và mô tả transaction/event semantics của wrapper đó, không suy ra từ tên method.

> [!WARNING]
> Một helper tự đặt tên `createOrFail()` có thể mở transaction hoặc nuốt exception khác nhau. Test trực tiếp implementation của project trước khi thay thế bằng `create()` hoặc `saveOrFail()`.

## Khi dùng

Không dùng tên này trong tài liệu/framework contract; nếu project có wrapper, phải dẫn link tới implementation và mô tả transaction/event semantics của wrapper đó, không suy ra từ tên method.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
