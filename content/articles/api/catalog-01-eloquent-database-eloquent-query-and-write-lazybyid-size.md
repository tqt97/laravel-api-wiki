---
id: catalog-01-eloquent-database-eloquent-query-and-write-lazybyid-size
title: lazyById($size)
summary: "Tra cứu lazyById($size): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lazybyid-size]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# lazyById($size)

## Bản chất

`lazyById($size)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
User::query()->where('active', true)->lazyById(500)->each($process);
// Output: LazyCollection yield theo key; batch query mở dần khi iterate.
```

**Bản chất.** `lazyById()` bọc keyset batching trong `LazyCollection`; query tiếp theo chỉ chạy khi consumer iterate tới batch mới.

**Khi dùng.** Dùng cho lazy scan có thể kéo dài; consumer phải xử lý duplicate/retry vì đây không phải snapshot.

> [!NOTE]
> Keyset scan tránh offset drift nhưng vẫn có insert/update cạnh tranh; giữ key ổn định và xử lý retry/duplicate.

## Khi dùng

Dùng cho lazy scan có thể kéo dài; consumer phải xử lý duplicate/retry vì đây không phải snapshot.

## Khi không dùng

> [!NOTE] > Keyset scan tránh offset drift nhưng vẫn có insert/update cạnh tranh; giữ key ổn định và xử lý retry/duplicate.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
