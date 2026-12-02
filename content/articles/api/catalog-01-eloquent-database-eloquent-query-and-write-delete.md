---
id: catalog-01-eloquent-database-eloquent-query-and-write-delete
title: delete()
summary: "Tra cứu delete(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, delete]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# delete()

## Bản chất

`delete()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = User::query()->where('archived_at', '<', now()->subYear())->delete();
// Output: số row bị xóa; soft delete hay hard delete tùy model.
```

**Bản chất.** Builder `delete()` xóa theo predicate ở database và trả affected-row count. Với model dùng `SoftDeletes`, nó thường chuyển thành cập nhật `deleted_at`; nó không tương đương gọi `delete()` trên từng instance.

**Khi dùng.** Dùng cho bulk delete khi retention/policy đã xác định; soft-delete và hard-delete phải được phân biệt rõ.

> [!NOTE]
> Bulk delete có semantics khác soft delete/model delete; kiểm tra retention, event và khả năng khôi phục trước khi chạy.

## Khi dùng

Dùng cho bulk delete khi retention/policy đã xác định; soft-delete và hard-delete phải được phân biệt rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
