---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-db-select
title: DB::select()
summary: "Tra cứu DB::select(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-select]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# DB::select()

## Bản chất

`DB::select()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Query Builder nâng cao / Raw SQL và bindings**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rows = DB::select(
    'SELECT status, COUNT(*) AS total FROM orders WHERE tenant_id = ? GROUP BY status',
    [$tenantId],
);

// Output: mảng stdClass từ driver; không có Eloquent hydration hoặc model lifecycle.
```

**Bản chất.** `DB::select()` gửi raw SELECT cùng bindings tới connection hiện tại. Bindings bảo vệ value, không biến SQL string thành portable query giữa các driver.

**Khi dùng.** Dùng khi cần CTE/window/optimizer hint/feature driver-specific đã được đo và test. Giữ SQL ở repository/query object, ghi rõ driver/version và kiểm tra result shape.

> [!WARNING]
> Binding chỉ áp dụng cho value, không bảo vệ tên table/column hay SQL fragment. Query result cũng phải được kiểm tra type/NULL semantics trên driver production.

## Khi dùng

Dùng khi cần CTE/window/optimizer hint/feature driver-specific đã được đo và test. Giữ SQL ở repository/query object, ghi rõ driver/version và kiểm tra result shape.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Query Builder nâng cao / Raw SQL và bindings**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
