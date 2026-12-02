---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-db-connection
title: DB::connection()
summary: "Tra cứu DB::connection(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-connection]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# DB::connection()

## Bản chất

`DB::connection()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Raw SQL và bindings / Connection ownership**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$reporting = DB::connection('reporting');

$rows = $reporting->table('orders')
    ->whereBetween('created_at', [$from, $to])
    ->get();

// Output: query chạy trên connection reporting; transaction của default connection không bao phủ nó.
```

**Bản chất.** `connection()` resolve connection/config/driver cụ thể. Mỗi connection có transaction, PDO session, isolation, read/write role và failure domain riêng.

**Khi dùng.** Dùng cho reporting hoặc bounded data store đã định nghĩa consistency. Nếu cùng một use case đọc/ghi nhiều connection, mô hình hóa outbox/saga/reconciliation thay vì giả định một `DB::transaction()` bao phủ tất cả.

> [!WARNING]
> Khi kiểm tra, instrument connection name trong query log. Nếu write/lock chạy trên `reporting` ngoài dự kiến, transaction và isolation guarantee của use case đã bị phá vỡ.

## Khi dùng

Dùng cho reporting hoặc bounded data store đã định nghĩa consistency. Nếu cùng một use case đọc/ghi nhiều connection, mô hình hóa outbox/saga/reconciliation thay vì giả định một `DB::transaction()` bao phủ tất cả.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::table()](./catalog-19-advanced-database-advanced-query-builder-and-connections-db-table)
- [selectRaw()](./catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw)
- [whereExists()](./catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/advanced-query-builder-and-connections.md`.
- Bài nguồn: **Advanced Query Builder và connections**; context: **Raw SQL và bindings / Connection ownership**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
