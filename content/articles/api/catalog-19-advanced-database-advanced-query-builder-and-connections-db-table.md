---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-db-table
title: DB::table()
summary: "Tra cứu DB::table(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-table]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists, catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn]
updated: 2026-12-02
---
# DB::table()

## Bản chất

`DB::table()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Ba tầng truy vấn / Query Builder nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$summary = DB::table('orders')
    ->select('status')
    ->selectRaw('COUNT(*) AS total')
    ->where('tenant_id', $tenantId)
    ->groupBy('status')
    ->orderBy('status')
    ->get();

// Output: collection các row aggregate, không phải Order model và không chạy model event/cast.
```

**Bản chất.** `DB::table()` tạo Query Builder theo connection mặc định. Kết quả là row data thô; không có Eloquent global scope, accessor, cast, relation hay Policy.

**Khi dùng.** Dùng cho aggregate/projection/bulk query khi model behavior không cần thiết. Tenant/visibility scope phải được viết rõ trong query; column list và sort nên là allowlist server-side.

> [!WARNING]
> Khi kiểm tra, kết quả phải là row/projection, không phải `Order` instance; nếu query builder âm thầm lộ field tenant khác hoặc bỏ qua scope domain thì đây là lỗi correctness, không chỉ là lỗi hiệu năng.

## Khi dùng

Dùng cho aggregate/projection/bulk query khi model behavior không cần thiết. Tenant/visibility scope phải được viết rõ trong query; column list và sort nên là allowlist server-side.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)
- [whereColumn()](./catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Ba tầng truy vấn / Query Builder nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
