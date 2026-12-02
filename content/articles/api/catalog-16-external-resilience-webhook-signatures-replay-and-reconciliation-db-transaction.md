---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-db-transaction
title: DB::transaction()
summary: "Tra cứu DB::transaction(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, db-transaction]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals]
updated: 2026-12-02
---
# DB::transaction()

## Bản chất

`DB::transaction()` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Xác minh payload / Inbox và idempotent processing**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$receipt = DB::transaction(function () use ($provider, $eventId, $payload, $raw) {
    $receipt = WebhookInbox::create([
        'provider' => $provider,
        'event_id' => $eventId,
        'payload_hash' => hash('sha256', $raw),
        'payload' => $payload,
        'status' => 'received',
    ]);

    ProcessWebhook::dispatch($receipt->id)->afterCommit();

    return $receipt;
});

// Output: receipt commit nguyên tử; job chỉ được dispatch sau commit.
```

**Bản chất.** Transaction gom inbox receipt và các thay đổi DB liên quan thành một commit boundary. Nó không rollback email, HTTP call, file hoặc charge đã thực hiện bên ngoài database.

**Khi dùng.** Giữ transaction ngắn, ghi trạng thái cần cho worker rồi dispatch sau commit. Không gọi provider bên trong transaction để tránh giữ lock trong lúc network chậm.

> [!WARNING]
> Transaction chỉ atomic với database connection đang dùng. Nếu callback đã gửi email hoặc charge trước khi transaction rollback, rollback không hoàn tác được side effect đó; hãy ghi receipt trước và xử lý ngoài transaction.

## Khi dùng

Giữ transaction ngắn, ghi trạng thái cần cho worker rồi dispatch sau commit. Không gọi provider bên trong transaction để tránh giữ lock trong lúc network chậm.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->getContent()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent)
- [hash_hmac()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac)
- [hash_equals()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Xác minh payload / Inbox và idempotent processing**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
