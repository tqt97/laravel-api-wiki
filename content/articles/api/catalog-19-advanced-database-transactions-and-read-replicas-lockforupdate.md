---
id: catalog-19-advanced-database-transactions-and-read-replicas-lockforupdate
title: lockForUpdate()
summary: "Tra cứu lockForUpdate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, lockforupdate]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# lockForUpdate()

## Bản chất

`lockForUpdate()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order = DB::transaction(function () use ($tenantId, $orderId): Order {
    return Order::query()
        ->where('tenant_id', $tenantId)
        ->whereKey($orderId)
        ->lockForUpdate()
        ->firstOrFail();
});

// Output: row phù hợp bị khóa cho tới commit/rollback, với điều kiện query đang ở transaction hỗ trợ lock.
```

**Bản chất.** `lockForUpdate()` là pessimistic lock; database quyết định lock granularity và wait/deadlock behavior. Gọi ngoài transaction có thể không tạo guarantee mong muốn.

**Khi dùng.** Dùng cho state transition/counter cần serialize cạnh tranh. Giữ predicate hẹp, có index, lock theo thứ tự ổn định và đặt lock timeout; không lock cả dataset để che thiếu invariant.

> [!NOTE]
> Khi kiểm tra, chạy hai transaction cạnh tranh cùng row và đo wait/deadlock. Nếu query không dùng index phù hợp, lock scope có thể rộng hơn row business dự kiến.

## Khi dùng

Dùng cho state transition/counter cần serialize cạnh tranh. Giữ predicate hẹp, có index, lock theo thứ tự ổn định và đặt lock timeout; không lock cả dataset để che thiếu invariant.

## Khi không dùng

Nếu query không dùng index phù hợp, lock scope có thể rộng hơn row business dự kiến.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Các guarantee cần tách / Transaction và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
