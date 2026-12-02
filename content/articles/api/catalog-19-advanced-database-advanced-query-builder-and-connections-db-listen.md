---
id: catalog-19-advanced-database-advanced-query-builder-and-connections-db-listen
title: DB::listen()
summary: "Tra cứu DB::listen(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/advanced-query-builder-and-connections.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-listen]
related: [catalog-19-advanced-database-advanced-query-builder-and-connections-db-table, catalog-19-advanced-database-advanced-query-builder-and-connections-selectraw, catalog-19-advanced-database-advanced-query-builder-and-connections-whereexists]
updated: 2026-12-02
---
# DB::listen()

## Bản chất

`DB::listen()` là API được tách riêng từ bài **Advanced Query Builder và connections**. Context nguồn: **Query Builder nâng cao / Raw SQL và bindings**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::listen(function (QueryExecuted $query): void {
    if ($query->time >= 200) {
        QueryTelemetry::record($query->connectionName, $query->time, $query->toRawSql());
    }
});

// Output: query chậm hơn 200 ms được ghi vào telemetry của process; listener không thay đổi query result.
```

**Bản chất.** `DB::listen()` đăng ký callback nhận `QueryExecuted` cho các query chạy trên connection đã đăng ký listener. Đây là instrumentation trong process, không phải lịch sử truy vấn durable và không tự đo lock wait ngoài thời gian quan sát được từ ứng dụng.

**Khi dùng.** Dùng ở môi trường quan sát có kiểm soát để phát hiện query chậm, sai connection hoặc N+1. Ngưỡng, sampling và redaction phải được cấu hình; không đặt listener nặng trong production request nếu chưa tính CPU, I/O và volume log.

> [!WARNING]
> `toRawSql()` có thể đưa dữ liệu nhạy cảm vào telemetry. Khi kiểm tra, dùng fixture có secret/PII và xác nhận redaction trước khi gửi log; không coi listener là audit trail hoặc bằng chứng query đã commit.

## Khi dùng

Dùng ở môi trường quan sát có kiểm soát để phát hiện query chậm, sai connection hoặc N+1. Ngưỡng, sampling và redaction phải được cấu hình; không đặt listener nặng trong production request nếu chưa tính CPU, I/O và volume log.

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
