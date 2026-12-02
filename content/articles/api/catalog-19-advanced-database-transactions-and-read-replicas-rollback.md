---
id: catalog-19-advanced-database-transactions-and-read-replicas-rollback
title: rollBack()
summary: "Tra cứu rollBack(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, rollback]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# rollBack()

## Bản chất

`rollBack()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::beginTransaction();

try {
    $invoice->markIssued();
    throw new DomainException('Validation failed');
} catch (Throwable $exception) {
    DB::rollBack();
    throw $exception;
}

// Output: thay đổi DB chưa commit bị hủy; exception vẫn được chuyển lên caller để quyết định response/retry.
```

**Bản chất.** `rollBack()` hủy thay đổi chưa commit của transaction hiện tại trên connection. Nó không xóa email, HTTP call, file hoặc event đã phát trước đó.

**Khi dùng.** Dùng trong manual transaction khi caller thực sự sở hữu mọi exception path. Không nuốt exception sau rollback; nếu có nested transaction/savepoint, phải hiểu driver và transaction depth đang được framework quản lý ra sao.

> [!WARNING]
> Khi kiểm tra, inject lỗi sau external side effect nhưng trước `rollBack()`; DB phải trở về state cũ nhưng side effect vẫn tồn tại và phải được xử lý bằng outbox/compensation, không phải rollback giả.

## Khi dùng

Dùng trong manual transaction khi caller thực sự sở hữu mọi exception path. Không nuốt exception sau rollback; nếu có nested transaction/savepoint, phải hiểu driver và transaction depth đang được framework quản lý ra sao.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
