---
id: catalog-19-advanced-database-transactions-and-read-replicas-outbox-record
title: Outbox record
summary: "Tra cứu Outbox record: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Advanced Database
language: PHP
source: Laravel Framework 13.x / api-catalog/19-advanced-database/transactions-and-read-replicas.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, advanced-database, outbox-record]
related: [catalog-19-advanced-database-transactions-and-read-replicas-db-transaction, catalog-19-advanced-database-transactions-and-read-replicas-db-begintransaction, catalog-19-advanced-database-transactions-and-read-replicas-commit]
updated: 2026-12-02
---
# Outbox record

## Bản chất

`Outbox record` là API được tách riêng từ bài **Transactions, read replicas và consistency**. Context nguồn: **Read-after-write / Dispatch và outbox**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($order): void {
    $order->update(['status' => 'paid']);

    OutboxMessage::create([
        'type' => 'order.paid',
        'aggregate_id' => $order->id,
        'dedupe_key' => 'order:'.$order->id.':paid',
        'status' => 'pending',
    ]);
});

// Output: business state và delivery intent cùng durable trong một DB commit.
```

**Bản chất.** Outbox ghi intent trong cùng transaction với state owner; relay đọc `pending`, publish/retry và cập nhật trạng thái. Đây là durable handoff, không phải distributed transaction.

**Khi dùng.** Dùng khi mất event sau commit gây hậu quả lớn. Relay/consumer cần lease, retry, dead-letter, dedupe và reconciliation; cleanup outbox phải dựa trên retention/evidence, không xóa ngay sau một lần publish.

> [!IMPORTANT]
> Khi kiểm tra, cố ý làm broker publish fail sau DB commit; relay phải retry cùng `dedupe_key`, còn consumer chạy lại không được tạo thêm business side effect.

## Khi dùng

Dùng khi mất event sau commit gây hậu quả lớn. Relay/consumer cần lease, retry, dead-letter, dedupe và reconciliation; cleanup outbox phải dựa trên retention/evidence, không xóa ngay sau một lần publish.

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
