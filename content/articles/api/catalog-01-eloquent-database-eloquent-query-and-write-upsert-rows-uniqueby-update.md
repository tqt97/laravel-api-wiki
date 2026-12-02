---
id: catalog-01-eloquent-database-eloquent-query-and-write-upsert-rows-uniqueby-update
title: upsert($rows, $uniqueBy, $update)
summary: "Tra cứu upsert($rows, $uniqueBy, $update): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, upsert-rows-uniqueby-update]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# upsert($rows, $uniqueBy, $update)

## Bản chất

`upsert($rows, $uniqueBy, $update)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::table('prices')->upsert($rows, ['product_id', 'currency'], ['amount_minor']);
// Output: database tự xử lý conflict theo unique key; không có model event.
```

**Bản chất.** Retry có thể chạy closure nhiều lần. Giữ side effects ngoài transaction hoặc đưa qua outbox/idempotent consumer.

**Khi dùng.** Dùng cho batch rows đã chuẩn hóa với uniqueBy rõ; kiểm tra khác biệt driver trước khi coi affected count là số model đã thay đổi.

> [!NOTE]
> `uniqueBy` không tự tạo index và conflict semantics khác giữa driver; kiểm tra schema trước khi coi operation là idempotent.

## Khi dùng

Dùng cho batch rows đã chuẩn hóa với uniqueBy rõ; kiểm tra khác biệt driver trước khi coi affected count là số model đã thay đổi.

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
