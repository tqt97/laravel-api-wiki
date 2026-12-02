---
id: catalog-01-eloquent-database-eloquent-query-and-write-first
title: first()
summary: "Tra cứu first(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, first]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# first()

## Bản chất

`first()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Bulk write và xử lý nhiều hàng / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::query()->where('active', true)->orderBy('id')->first();
// Output: user active có id nhỏ nhất hoặc null; orderBy làm “first” deterministic.
```

**Bản chất.** `first()` lấy row đầu theo query hiện tại và trả `null` nếu không có. Không có order thì database không bảo đảm row nào là đầu.

**Khi dùng.** Dùng khi nhiều row là hợp lệ và chỉ cần một đại diện; không dùng để che invariant “phải duy nhất”.

> [!NOTE]
> Nếu thứ tự ảnh hưởng nghiệp vụ, luôn khai báo order ổn định, tốt nhất có tie-breaker unique.

## Khi dùng

Dùng khi nhiều row là hợp lệ và chỉ cần một đại diện; không dùng để che invariant “phải duy nhất”.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Bulk write và xử lý nhiều hàng / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
