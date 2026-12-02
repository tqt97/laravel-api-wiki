---
id: catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction
title: DB::beginTransaction()
summary: "Tra cứu DB::beginTransaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-begintransaction]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-commit, catalog-19-advanced-database-transactions-and-read-replicas-rollback]
updated: 2026-12-02
---
# DB::beginTransaction()

## Bản chất

`DB::beginTransaction()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::beginTransaction();

try {
    $invoice->update(['status' => 'issued']);
    InvoiceNumber::create(['invoice_id' => $invoice->id]);
    DB::commit();
} catch (Throwable $exception) {
    DB::rollBack();
    throw $exception;
}

// Output: caller tự sở hữu mọi nhánh commit/rollback; exception không bị nuốt.
```

**Bản chất.** Manual transaction cho phép điều khiển nhiều phase/savepoint nhưng làm ownership/error path rõ ràng hơn ở caller. Trên long-lived worker, transaction không được để sót qua job boundary.

**Khi dùng.** Chỉ dùng khi closure abstraction không đủ hoặc cần savepoint/phase rõ. Với flow thông thường, `DB::transaction()` dễ audit hơn và giảm nguy cơ connection bị giữ transaction mở.

> [!WARNING]
> Khi kiểm tra, mọi exception path phải gọi rollback đúng connection; kiểm tra long-lived worker sau lỗi không còn transaction mở hoặc lock giữ lại cho job kế tiếp.

## Khi dùng

Chỉ dùng khi closure abstraction không đủ hoặc cần savepoint/phase rõ. Với flow thông thường, `DB::transaction()` dễ audit hơn và giảm nguy cơ connection bị giữ transaction mở.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [commit()](./catalog-19-advanced-database-transactions-and-read-replicas-commit)
- [rollBack()](./catalog-19-advanced-database-transactions-and-read-replicas-rollback)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Các guarantee cần tách / Transaction và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
