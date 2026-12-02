---
id: catalog-19-advanced-database-transactions-and-read-replicas-sharedlock
title: sharedLock()
summary: "Tra cứu sharedLock(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, sharedlock]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# sharedLock()

## Bản chất

`sharedLock()` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Các guarantee cần tách / Transaction và lock**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$balance = DB::transaction(function () use ($accountId): int {
    return Account::query()
        ->whereKey($accountId)
        ->sharedLock()
        ->value('balance_minor');
});

// Output: read chạy với shared lock trong transaction hiện tại; concurrent write có thể phải chờ tùy driver/isolation.
```

**Bản chất.** `sharedLock()` yêu cầu database áp dụng read/shared lock cho các row được chọn, khác `lockForUpdate()` ở chỗ mục tiêu chính là bảo vệ lần đọc khỏi thay đổi đồng thời trong transaction. Exact lock compatibility và thời điểm nhả lock phụ thuộc engine/isolation.

**Khi dùng.** Dùng khi cần đọc một snapshot/row không bị writer thay đổi trước khi transaction hoàn tất nhưng chưa muốn tuyên bố service sở hữu quyền update. Nếu code sẽ đọc rồi ghi cùng row, `lockForUpdate()` thường diễn đạt intent rõ hơn.

> [!WARNING]
> Khi kiểm tra, chạy reader và writer cạnh tranh trên database production-like; xác nhận shared lock có giữ tới commit và không biến thành full-table lock do thiếu index. Không coi `sharedLock()` là authorization, unique constraint hoặc guarantee chống mọi race.

## Khi dùng

Dùng khi cần đọc một snapshot/row không bị writer thay đổi trước khi transaction hoàn tất nhưng chưa muốn tuyên bố service sở hữu quyền update. Nếu code sẽ đọc rồi ghi cùng row, `lockForUpdate()` thường diễn đạt intent rõ hơn.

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
