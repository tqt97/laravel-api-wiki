---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-whentransactionrunslongerthan-ms-callback
title: DB::whenTransactionRunsLongerThan($ms, $callback)
summary: "Tra cứu DB::whenTransactionRunsLongerThan($ms, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-whentransactionrunslongerthan-ms-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::whenTransactionRunsLongerThan($ms, $callback)

## Bản chất

`DB::whenTransactionRunsLongerThan($ms, $callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc sau khi ghi khi dùng read replica / Transaction duration và query inspection**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::whenTransactionRunsLongerThan(500, function ($connection, $event): void {
    logger()->warning('long transaction', ['connection' => $connection->getName()]);
});
// Output: callback chạy khi transaction vượt 500ms; đây là telemetry, không tự rollback.
```

**Bản chất.** API đăng ký hook chẩn đoán transaction duration. Nó không dừng transaction và không rollback thay ứng dụng.

**Khi dùng.** Dùng để cảnh báo transaction giữ lock lâu; callback chỉ quan sát, không thay rollback policy.

> [!NOTE]
> Không dùng callback để thực hiện thêm query hoặc gọi provider; như vậy có thể làm transaction dài hơn.

## Khi dùng

Dùng để cảnh báo transaction giữ lock lâu; callback chỉ quan sát, không thay rollback policy.

## Khi không dùng

> [!NOTE] > Không dùng callback để thực hiện thêm query hoặc gọi provider; như vậy có thể làm transaction dài hơn.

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
