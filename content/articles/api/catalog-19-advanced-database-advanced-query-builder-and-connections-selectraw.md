---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw
title: selectRaw()
summary: "Tra cứu selectRaw(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, selectraw]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists, catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn]
updated: 2026-12-02
---
# selectRaw()

## Bản chất

`selectRaw()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Ba tầng truy vấn / Query Builder nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rows = DB::table('orders')
    ->select('tenant_id')
    ->selectRaw('SUM(total_minor) AS revenue_minor')
    ->where('status', 'paid')
    ->groupBy('tenant_id')
    ->get();

// Output: expression aggregate được đưa vào SELECT; giá trị động vẫn phải truyền qua binding.
```

**Bản chất.** `selectRaw()` chèn expression vào select list và nhận bindings khi cần. Database không bind identifier như tên cột/table, nên dynamic column phải map từ allowlist.

**Khi dùng.** Dùng cho expression không tiện biểu diễn bằng fluent API. Kiểm tra alias, numeric precision, NULL behavior và execution plan trên driver mục tiêu.

> [!WARNING]
> Không ghép trực tiếp `$request->input('sort')` vào `selectRaw()`; bind values không bảo vệ identifier không được allowlist.

> [!NOTE]
> Khi kiểm tra, thay đổi value binding không được thay đổi SQL structure; thay đổi sort/column chỉ được map tới expression nằm trong allowlist và phải giữ alias/type ổn định.

## Khi dùng

Dùng cho expression không tiện biểu diễn bằng fluent API. Kiểm tra alias, numeric precision, NULL behavior và execution plan trên driver mục tiêu.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)
- [whereColumn()](./catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Ba tầng truy vấn / Query Builder nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
