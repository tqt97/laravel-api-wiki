---
id: catalog-19-advanced-database-transactions-and-read-replicas-aftercommit
title: afterCommit()
summary: "Tra cứu afterCommit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, aftercommit]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# afterCommit()

## Bản chất

`afterCommit()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Read-after-write / Dispatch và outbox**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($order): void {
    $order->update(['status' => 'paid']);
    OrderPaid::dispatch($order->id)->afterCommit();
});

// Output: job chỉ được phát sau khi transaction commit thành công.
```

**Bản chất.** `afterCommit()` trì hoãn dispatch qua transaction boundary hiện tại. Nó ngăn worker đọc state chưa commit nhưng không đảm bảo queue publish exactly-once hoặc consumer side effect exactly-once.

**Khi dùng.** Dùng job có thể load model theo ID sau commit. Theo dõi dispatch failure và cân nhắc outbox khi mất job giữa commit và queue broker là unacceptable.

> [!WARNING]
> Khi kiểm tra, rollback transaction phải không phát job; commit thành công nhưng queue unavailable phải được monitoring/outbox phát hiện, vì `afterCommit()` không tạo durable queue handoff.

## Khi dùng

Dùng job có thể load model theo ID sau commit. Theo dõi dispatch failure và cân nhắc outbox khi mất job giữa commit và queue broker là unacceptable.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Read-after-write / Dispatch và outbox**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
