---
id: catalog-19-advanced-database-transactions-and-read-replicas-usewritepdo
title: useWritePdo()
summary: "Tra cứu useWritePdo(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, usewritepdo]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# useWritePdo()

## Bản chất

`useWritePdo()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Deadlock retry / Read-after-write**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->update(['status' => 'paid']);

$fresh = Order::query()
    ->useWritePdo()
    ->whereKey($order->id)
    ->firstOrFail();

// Output: critical read đi writer trong topology read/write; không phải replica đã được đồng bộ.
```

**Bản chất.** `useWritePdo()` ép query dùng writer connection thay vì read PDO. Nó xử lý một read-after-write point, không thay đổi transaction isolation hay replica lag toàn hệ thống.

**Khi dùng.** Dùng cho redirect detail, idempotency response hoặc read cần thấy commit vừa xảy ra. Với UX chấp nhận eventual consistency, pending state/sticky connection có thể ít tốn writer hơn.

> [!WARNING]
> Rải `useWritePdo()` khắp codebase chỉ để che stale read sẽ làm mất capacity writer mà không giải quyết thiết kế consistency.

> [!NOTE]
> Đo writer/replica route và lag trước khi chọn API. Nếu dữ liệu cần historical/eventual semantics, pending state hoặc version check rõ hơn việc ép mọi request về writer.

## Khi dùng

Dùng cho redirect detail, idempotency response hoặc read cần thấy commit vừa xảy ra. Với UX chấp nhận eventual consistency, pending state/sticky connection có thể ít tốn writer hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Deadlock retry / Read-after-write**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
