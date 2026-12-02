---
id: catalog-01-eloquent-database-eloquent-query-and-write-update
title: update([...])
summary: "Tra cứu update([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, update]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# update([...])

## Bản chất

`update([...])` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Query Builder nâng cao: lateral join, JSON và full-text / Scalar reads, aggregates và bulk lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$affected = User::query()->where('disabled', true)->update(['archived_at' => now()]);
// Output: số row bị ảnh hưởng; không phát updating/updated cho từng model.
```

**Bản chất.** Builder `update()` phát một SQL update trên các row match và trả affected-row count. Nó không đi qua dirty checking, accessor/mutator hay event lifecycle của từng model.

**Khi dùng.** Dùng khi predicate đã xác định và không cần hydrate từng model; kiểm tra ảnh hưởng của việc bỏ qua event.

> [!NOTE]
> Builder update bỏ qua model events và có thể bỏ qua cast/accessor; audit/domain side effect phải được xử lý riêng.

## Khi dùng

Dùng khi predicate đã xác định và không cần hydrate từng model; kiểm tra ảnh hưởng của việc bỏ qua event.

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
