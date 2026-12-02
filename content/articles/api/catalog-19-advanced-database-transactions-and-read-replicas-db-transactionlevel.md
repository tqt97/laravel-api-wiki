---
id: catalog-19-advanced-database-transactions-and-read-replicas-db-transactionlevel
title: DB::transactionLevel()
summary: "Tra cứu DB::transactionLevel(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, db-transactionlevel]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# DB::transactionLevel()

## Bản chất

`DB::transactionLevel()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function (): void {
    $outerLevel = DB::transactionLevel();

    $innerLevel = DB::transaction(function (): int {
        return DB::transactionLevel();
    });

    logger()->debug('transaction nesting', [
        'outer' => $outerLevel,
        'inner' => $innerLevel,
    ]);
});

// Output: level phản ánh nesting trên connection hiện tại; inner closure không tạo distributed transaction mới.
```

**Bản chất.** `transactionLevel()` trả về độ sâu transaction mà connection hiện tại đang quản lý. Laravel có thể dùng savepoint hoặc transaction depth tùy driver/cấu hình; con số này không phải số connection, không phải commit sequence và không cho biết outermost transaction sẽ commit.

**Khi dùng.** Dùng để debug ownership, guard code chỉ được gọi ở outer boundary hoặc xác định vì sao `afterCommit()` chưa chạy. Không dùng level như business authorization hoặc như cách tự quyết định gọi `commit()` trong service lồng nhau.

> [!NOTE]
> Khi kiểm tra, assert level trước/sau nested closure và inject exception ở inner layer. Phải xác định rõ exception có rollback toàn outer transaction hay chỉ rollback savepoint trên driver mục tiêu; đừng suy luận từ SQLite sang production database.

## Khi dùng

Dùng để debug ownership, guard code chỉ được gọi ở outer boundary hoặc xác định vì sao `afterCommit()` chưa chạy. Không dùng level như business authorization hoặc như cách tự quyết định gọi `commit()` trong service lồng nhau.

## Khi không dùng

Phải xác định rõ exception có rollback toàn outer transaction hay chỉ rollback savepoint trên driver mục tiêu; đừng suy luận từ SQLite sang production database.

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
