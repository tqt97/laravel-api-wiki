---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-connection-totalqueryduration
title: DB::connection()->totalQueryDuration()
summary: "Tra cứu DB::connection()->totalQueryDuration(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-connection-totalqueryduration]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::connection()->totalQueryDuration()

## Bản chất

`DB::connection()->totalQueryDuration()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$before = DB::connection()->totalQueryDuration();
User::query()->where('active', true)->count();
$elapsed = DB::connection()->totalQueryDuration() - $before;
// Output: tổng thời gian query của connection trong lifecycle hiện tại.
```

**Bản chất.** Đây là cumulative telemetry của connection, không phải wall-clock duration của request và không tự chỉ ra query nào chậm.

**Khi dùng.** Kết hợp với request/job context và `DB::listen()` để đo budget; reset/lifecycle phải rõ trong worker lâu sống.

> [!NOTE]
> Không so sánh trực tiếp cumulative query time với latency người dùng nếu chưa trừ network/render.

## Khi dùng

Kết hợp với request/job context và `DB::listen()` để đo budget; reset/lifecycle phải rõ trong worker lâu sống.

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
