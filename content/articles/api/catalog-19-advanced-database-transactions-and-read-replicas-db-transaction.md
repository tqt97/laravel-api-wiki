---
id: catalog-19-advanced-database-transactions-and-read-replicas-db-transaction
title: DB::transaction()
summary: "Tra cứu DB::transaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-transaction]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit, catalog-19-advanced-database-transactions-and-read-replicas-rollback]
updated: 2026-12-02
---
# DB::transaction()

## Bản chất

`DB::transaction()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order = DB::transaction(function () use ($orderId): Order {
    $order = Order::query()->lockForUpdate()->findOrFail($orderId);

    abort_if($order->status !== 'pending', 409, 'Order is not payable');

    $order->update(['status' => 'paid']);
    PaymentLedger::create([
        'order_id' => $order->id,
        'amount_minor' => $order->total_minor,
    ]);

    return $order->fresh();
});

// Output: order và ledger cùng commit hoặc cùng rollback trên connection này.
```

**Bản chất.** Closure return value được trả ra ngoài; exception trong closure khiến transaction rollback. Atomicity chỉ áp dụng cho database work thuộc đúng connection và transaction boundary.

**Khi dùng.** Giữ transaction ngắn, lock sau khi có predicate/index rõ và không gọi network/email/file bên trong. Domain invariant phải được kiểm tra trong transaction, không chỉ ở controller trước đó.

> [!IMPORTANT]
> Khi kiểm tra, ép lỗi sau khi ghi ledger nhưng trước khi closure kết thúc phải để cả order và ledger không tồn tại ở transaction đó; email/provider bên ngoài DB không được giả định rollback.

## Khi dùng

Giữ transaction ngắn, lock sau khi có predicate/index rõ và không gọi network/email/file bên trong. Domain invariant phải được kiểm tra trong transaction, không chỉ ở controller trước đó.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)
- [rollBack()](./catalog-19-advanced-database-transactions-and-read-replicas-rollback)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Các guarantee cần tách / Transaction và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
