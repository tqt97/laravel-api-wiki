---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-listen-callback
title: DB::listen($callback)
summary: "Tra cứu DB::listen($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-listen-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::listen($callback)

## Bản chất

`DB::listen($callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::listen(function (QueryExecuted $query): void {
    if ($query->time > 100) {
        logger()->warning('slow query', ['sql' => $query->toRawSql(), 'ms' => $query->time]);
    }
});
// Output: query vượt ngưỡng được ghi telemetry; đăng ký hook một lần lúc boot.
```

**Bản chất.** `DB::listen()` nhận event sau mỗi query trên connection; nó không sửa query và không thay profiler/EXPLAIN.

**Khi dùng.** Dùng để phát hiện slow query/N+1 với sampling; redact bindings và không đăng ký lặp trong long-lived worker.

> [!NOTE]
> Log raw SQL có thể chứa PII; production nên ưu tiên metric và fingerprint query.

| `API` | Ít được dùng để | Cảnh báo |
| `---` | --- | --- |
| `DB::whenTransactionRunsLongerThan($ms, $callback)` | Tìm transaction giữ lock lâu; callback có event commit/rollback và duration | Dùng metric/alert có sampling; không log bindings/PII |
| `DB::connection()->totalQueryDuration()` | Đọc cumulative query time hiện tại | Reset/lifecycle phải đúng request/worker; không nhầm wall-clock request time |
| `DB::pretend($callback)` | Thu SQL được phát trong callback để review | Callback PHP vẫn chạy; không thực thi/không chứng minh query plan hay DDL an toàn |
| `DB::listen($callback)` | Chẩn đoán từng query | Đăng ký một lần lúc boot; không log SQL/raw bindings production mặc định |

## Khi dùng

Dùng để phát hiện slow query/N+1 với sampling; redact bindings và không đăng ký lặp trong long-lived worker.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
