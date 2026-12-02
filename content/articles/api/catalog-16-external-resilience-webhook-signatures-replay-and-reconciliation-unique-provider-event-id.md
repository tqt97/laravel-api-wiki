---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-unique-provider-event-id
title: Unique(provider, event_id)
summary: "Tra cứu Unique(provider, event_id): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, unique-provider-event-id]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals]
updated: 2026-12-02
---
# Unique(provider, event_id)

## Bản chất

`Unique(provider, event_id)` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Xác minh payload / Inbox và idempotent processing**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Schema::create('webhook_inboxes', function (Blueprint $table): void {
    $table->id();
    $table->string('provider');
    $table->string('event_id');
    $table->string('payload_hash', 64);
    $table->string('status');
    $table->json('payload');
    $table->unique(['provider', 'event_id']);
});

// Output: hai request đồng thời cùng event không thể cùng tạo hai receipt hợp lệ.
```

**Bản chất.** Unique constraint là invariant cuối cùng tại database. `exists()` rồi `insert()` không đủ vì hai request đồng thời đều có thể thấy record chưa tồn tại.

**Khi dùng.** Khi bắt duplicate key, đọc receipt hiện có và so sánh `payload_hash`. Cùng event ID nhưng payload khác là conflict cần quarantine/alert, không trả ACK như duplicate bình thường.

> [!IMPORTANT]
> Idempotency key phải có phạm vi provider; event ID trùng giữa hai provider không nhất thiết là cùng event.

## Khi dùng

Khi bắt duplicate key, đọc receipt hiện có và so sánh `payload_hash`. Cùng event ID nhưng payload khác là conflict cần quarantine/alert, không trả ACK như duplicate bình thường.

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
