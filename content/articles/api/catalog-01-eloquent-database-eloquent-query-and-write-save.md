---
id: catalog-01-eloquent-database-eloquent-query-and-write-save
title: save()
summary: "Tra cứu save(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, save]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# save()

## Bản chất

`save()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->status = 'paid';
$saved = $order->save();
// Output: bool; model events/casts chạy theo lifecycle instance.
```

**Bản chất.** `save()` persist một model instance qua dirty checking, casts và model events; transaction nhiều model vẫn phải do caller mở.

**Khi dùng.** Dùng cho thay đổi một model đã hydrate khi cần casts/events/dirty tracking; bulk update không có cùng lifecycle.

> [!NOTE]
> `save()` chỉ commit instance hiện tại. Nếu use case đổi order và inventory cùng lúc, test lỗi giữa hai lần save phải chứng minh caller đã bọc transaction hoặc chấp nhận partial state.

## Khi dùng

Dùng cho thay đổi một model đã hydrate khi cần casts/events/dirty tracking; bulk update không có cùng lifecycle.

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
