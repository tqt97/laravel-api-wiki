---
id: catalog-19-advanced-database-transactions-and-read-replicas-db-transaction-2
title: DB::transaction()
summary: "Tra cứu DB::transaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-transaction]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# DB::transaction()

## Bản chất

`DB::transaction()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Transaction và lock / Deadlock retry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = DB::transaction(function () use ($orderId): string {
    $order = Order::query()->lockForUpdate()->findOrFail($orderId);
    $order->update(['status' => 'paid']);

    return $order->status;
}, attempts: 3);

// Output: transaction có thể được chạy lại khi framework nhận diện deadlock; closure phải repeat-safe.
```

**Bản chất.** `attempts` dành cho transaction failure phù hợp như deadlock, không phải retry mọi exception hoặc retry business rejection.

**Khi dùng.** Mọi statement trong closure phải có thể chạy lại mà không gửi duplicate side effect. Cải thiện thứ tự lock, index và transaction duration trước khi tăng attempts; metric deadlock là tín hiệu query design có vấn đề.

> [!IMPORTANT]
> Không dispatch job, gửi email, charge provider hoặc gọi webhook bên trong closure retry nếu side effect chưa có idempotency.

> [!WARNING]
> Khi kiểm tra, inject deadlock ở attempt đầu và kiểm tra closure chạy lại không tạo duplicate row/side effect. Business exception hoặc validation failure không được bị retry như deadlock.

## Khi dùng

Mọi statement trong closure phải có thể chạy lại mà không gửi duplicate side effect. Cải thiện thứ tự lock, index và transaction duration trước khi tăng attempts; metric deadlock là tín hiệu query design có vấn đề.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Transaction và lock / Deadlock retry**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
