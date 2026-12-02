---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists
title: whereExists()
summary: "Tra cứu whereExists(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, whereexists]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn]
updated: 2026-12-02
---
# whereExists()

## Bản chất

`whereExists()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Ba tầng truy vấn / Query Builder nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$customers = DB::table('customers')
    ->whereExists(function ($query) use ($tenantId) {
        $query->selectRaw('1')
            ->from('orders')
            ->whereColumn('orders.customer_id', 'customers.id')
            ->where('orders.tenant_id', $tenantId)
            ->where('orders.status', 'paid');
    })
    ->get();

// Output: chỉ lấy customer có ít nhất một paid order trong đúng tenant.
```

**Bản chất.** `whereExists()` tạo correlated subquery, thường phù hợp khi chỉ cần kiểm tra tồn tại và không cần hydrate/join nhiều row con.

**Khi dùng.** Dùng khi predicate tồn tại là invariant; index `orders(customer_id, tenant_id, status)` và query plan quyết định hiệu năng. Nếu cần aggregate/count, `join` hoặc `withCount` có thể diễn đạt rõ hơn.

> [!IMPORTANT]
> Khi kiểm tra, customer có order paid ở tenant khác không được match. Kiểm tra `EXPLAIN` phải cho thấy correlation và tenant predicate dùng index phù hợp trên dữ liệu gần production.

## Khi dùng

Dùng khi predicate tồn tại là invariant; index `orders(customer_id, tenant_id, status)` và query plan quyết định hiệu năng. Nếu cần aggregate/count, `join` hoặc `withCount` có thể diễn đạt rõ hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereColumn()](./catalog-19-advanced-database-advanced-query-builder-and-connections-wherecolumn)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Ba tầng truy vấn / Query Builder nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
