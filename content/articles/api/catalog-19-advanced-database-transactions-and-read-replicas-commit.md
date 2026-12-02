---
id: catalog-19-advanced-database-transactions-and-read-replicas-commit
title: commit()
summary: "Tra cứu commit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, commit]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-rollback]
updated: 2026-12-02
---
# commit()

## Bản chất

`commit()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::beginTransaction();

try {
    $invoice->markIssued();
    DB::commit();
} catch (Throwable $exception) {
    DB::rollBack();
    throw $exception;
}

// Output: commit làm thay đổi DB visibility; after-commit dispatch chỉ được xem là hợp lệ sau điểm này.
```

**Bản chất.** `commit()` kết thúc transaction hiện tại và làm các thay đổi thuộc connection đó visible theo isolation/driver. Nó không phát queue message, gửi email hay hoàn tác side effect ngoài database.

**Khi dùng.** Chỉ gọi khi caller chắc chắn mọi invariant đã đạt và transaction depth/connection đúng. Với flow thông thường, ưu tiên `DB::transaction()` để framework sở hữu commit point và exception handling.

> [!IMPORTANT]
> Khi kiểm tra, lỗi xảy ra trước `commit()` phải không làm business state visible; sau `commit()` không được giả định có thể rollback bằng cách ném exception ở code phía sau.

## Khi dùng

Chỉ gọi khi caller chắc chắn mọi invariant đã đạt và transaction depth/connection đúng. Với flow thông thường, ưu tiên `DB::transaction()` để framework sở hữu commit point và exception handling.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [DB::transaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-transaction)
- [DB::beginTransaction()](./catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction)
- [rollBack()](./catalog-19-advanced-database-transactions-and-read-replicas-rollback)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/19-advanced-database/transactions-and-read-replicas.md`.
- Bài nguồn: **Transactions, read replicas và consistency**; context: **Các guarantee cần tách / Transaction và lock**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
