---
id: catalog-01-eloquent-database-eloquent-query-and-write-firstornew
title: firstOrNew()
summary: "Tra cứu firstOrNew(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, firstornew]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# firstOrNew()

## Bản chất

`firstOrNew()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`firstOrFail()` và `sole()` / `firstOrNew()` và `firstOrCreate()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$draft = Draft::query()->firstOrNew(['external_id' => $id]);
// Output: model tồn tại hoặc model mới với exists=false; chưa có INSERT.
$draft->fill(['title' => $title])->save();
// Output: chỉ sau save() dữ liệu mới được ghi và lifecycle mới chạy.
```

**Bản chất.** `firstOrNew()` trả model đã tìm thấy hoặc một instance mới chưa persist; nó không tự INSERT và không tự giải quyết race giữa hai lookup.

**Khi dùng.** Dùng cho form draft hoặc flow cần thay đổi nhiều field trước insert. Sau `firstOrNew()` phải phân biệt `exists=false` với row đã tìm thấy; unique constraint và conflict handling vẫn bắt buộc khi save chạy đồng thời.

> [!NOTE]
> `firstOrNew()` chỉ trả instance chưa lưu khi thiếu row; hai request vẫn có thể cùng thấy thiếu, nên unique index và xử lý conflict vẫn bắt buộc.

## Khi dùng

Dùng cho form draft hoặc flow cần thay đổi nhiều field trước insert. Sau `firstOrNew()` phải phân biệt `exists=false` với row đã tìm thấy; unique constraint và conflict handling vẫn bắt buộc khi save chạy đồng thời.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`firstOrFail()` và `sole()` / `firstOrNew()` và `firstOrCreate()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
