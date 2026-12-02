---
id: catalog-01-eloquent-database-eloquent-query-and-write-lockforupdate
title: lockForUpdate()
summary: "Tra cứu lockForUpdate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, lockforupdate]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# lockForUpdate()

## Bản chất

`lockForUpdate()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($id): void {
    $row = Product::query()->whereKey($id)->lockForUpdate()->firstOrFail();
    $row->decrement('stock');
});
// Output: transaction serialize cạnh tranh trên row tùy isolation/driver.
```

**Bản chất.** `lockForUpdate()` yêu cầu database khóa row được đọc cho tới commit/rollback; ngoài transaction lock không tạo bảo vệ lâu dài.

**Khi dùng.** Dùng trong read-modify-write cần serialize; giữ transaction ngắn để không giữ lock qua external I/O.

> [!NOTE]
> Lock phải nằm trong transaction và cần index đúng; nếu fetch quá rộng có thể khóa nhiều row hơn dự kiến.

## Khi dùng

Dùng trong read-modify-write cần serialize; giữ transaction ngắn để không giữ lock qua external I/O.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
