---
id: catalog-01-eloquent-database-eloquent-query-and-write-firstorfail
title: firstOrFail()
summary: "Tra cứu firstOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, firstorfail]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-sole]
updated: 2026-12-02
---
# firstOrFail()

## Bản chất

`firstOrFail()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`find()` và `findOrFail()` / `firstOrFail()` và `sole()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()->where('email', $email)->firstOrFail();
// Output: trả user đầu tiên theo query; không có row thì ném ModelNotFoundException.
```

**Bản chất.** `firstOrFail()` chỉ yêu cầu có ít nhất một row; nếu query không có order tường minh, “first” không phải business ordering.

**Khi dùng.** Dùng cho resource lookup ở HTTP boundary khi missing phải trở thành 404. Nếu nhiều row là lỗi dữ liệu, API này không phát hiện invariant đó.

> [!NOTE]
> `firstOrFail()` chỉ yêu cầu có ít nhất một row và lấy row đầu theo order; nếu nhiều row là lỗi invariant, dùng `sole()` hoặc unique constraint.

## Khi dùng

Dùng cho resource lookup ở HTTP boundary khi missing phải trở thành 404. Nếu nhiều row là lỗi dữ liệu, API này không phát hiện invariant đó.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [sole()](./catalog-01-eloquent-database-eloquent-query-and-write-sole)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`find()` và `findOrFail()` / `firstOrFail()` và `sole()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
