---
id: catalog-01-eloquent-database-eloquent-query-and-write-decrement
title: decrement()
summary: "Tra cứu decrement(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, decrement]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# decrement()

## Bản chất

`decrement()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = Product::query()->whereKey($id)->decrement('stock', $quantity);
// Output: số row cập nhật; biểu thức cộng/trừ chạy trong SQL.
```

**Bản chất.** `decrement()` tạo phép trừ atomic ở SQL; nó không tự đảm bảo giá trị không âm và instance đã load không tự phản ánh database mới.

**Khi dùng.** Dùng cho counter atomic ở SQL; thêm điều kiện giới hạn nếu nghiệp vụ không cho phép tồn kho âm.

> [!NOTE]
> `decrement()` không tự chặn số âm; thêm predicate `where` hoặc constraint nếu counter có lower bound.

## Khi dùng

Dùng cho counter atomic ở SQL; thêm điều kiện giới hạn nếu nghiệp vụ không cho phép tồn kho âm.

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
