---
id: catalog-01-eloquent-database-eloquent-query-and-write-firstor-columns-callback
title: firstOr($columns, $callback)
summary: "Tra cứu firstOr($columns, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, firstor-columns-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# firstOr($columns, $callback)

## Bản chất

`firstOr($columns, $callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Transaction duration và query inspection / Scalar `OrFail` và callback fallback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()->where('email', $email)->firstOr(
    columns: ['id', 'email'],
    callback: fn () => User::make(['email' => $email]),
);
// Output: model từ DB hoặc model mới chưa được save.
```

**Bản chất.** `firstOr()` trả row đầu nếu có; callback chỉ là fallback khi query không có row và model fallback chưa được persist.

**Khi dùng.** Dùng fallback tạo object chưa lưu; dùng firstOrCreate() khi fallback phải persist và được database bảo vệ.

> [!NOTE]
> Callback của `firstOr()` là fallback đọc/tạo object; dùng `firstOrCreate()` nếu nghiệp vụ thực sự cần ghi và cần xử lý race bằng unique constraint.

## Khi dùng

Dùng fallback tạo object chưa lưu; dùng firstOrCreate() khi fallback phải persist và được database bảo vệ.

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
