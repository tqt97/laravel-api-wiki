---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-db-statement
title: DB::statement()
summary: "Tra cứu DB::statement(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-statement]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# DB::statement()

## Bản chất

`DB::statement()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Query Builder nâng cao / Raw SQL và bindings**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// PostgreSQL-specific example.
DB::transaction(function () use ($invoiceId): void {
    DB::statement('SET LOCAL statement_timeout = 2000');
    Invoice::query()->whereKey($invoiceId)->update(['status' => 'processing']);
});
// Output: PostgreSQL session timeout của transaction hiện tại được đặt là 2 giây; API không trả result set.
```

**Bản chất.** `statement()` thực thi SQL không nhằm lấy row result. Ở ví dụ này, `SET LOCAL` chỉ có hiệu lực trong transaction PostgreSQL hiện tại; behavior của session setting, DDL, lock và transaction phụ thuộc driver.

**Khi dùng.** Dùng cho statement cần side effect SQL có chủ đích, ghi chú rõ transaction/session scope và rollback behavior. Không nhận SQL/identifier từ client; không coi `true` là business success nếu chưa kiểm tra state sau đó.

> [!IMPORTANT]
> Khi kiểm tra, `DB::statement()` thành công chỉ chứng minh driver chấp nhận statement. Với DDL/session setting/lock, phải kiểm tra state hoặc metadata sau đó và xác nhận statement chạy đúng connection.

## Khi dùng

Dùng cho statement cần side effect SQL có chủ đích, ghi chú rõ transaction/session scope và rollback behavior. Không nhận SQL/identifier từ client; không coi `true` là business success nếu chưa kiểm tra state sau đó.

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
