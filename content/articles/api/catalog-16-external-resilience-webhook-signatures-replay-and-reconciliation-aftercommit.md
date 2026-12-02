---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-aftercommit
title: afterCommit()
summary: "Tra cứu afterCommit(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, aftercommit]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals]
updated: 2026-12-02
---
# afterCommit()

## Bản chất

`afterCommit()` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Inbox và idempotent processing / Dispatch và retry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
WebhookReceived::dispatch($receipt->id)->afterCommit();

return response()->json(['accepted' => true], 202);
// Output: worker chỉ nhận receipt sau khi transaction đã commit; không có job trỏ vào row chưa tồn tại.
```

**Bản chất.** `afterCommit()` trì hoãn dispatch cho tới khi transaction hiện tại commit. Nó bảo vệ read-after-dispatch đối với database receipt, nhưng không làm queue delivery exactly-once.

**Khi dùng.** Dùng với job chỉ cần ID receipt và có thể retry. Nếu transaction rollback, job không nên được phát; nếu dispatch sau commit thất bại, cần outbox/dispatch monitoring cho độ bền cao hơn.

> [!NOTE]
> `afterCommit()` giải quyết race “job chạy trước khi row commit”, không giải quyết mất job sau commit. Muốn kiểm chứng độ bền, mô phỏng queue unavailable ngay sau commit và kiểm tra outbox/monitoring có phát hiện receipt chưa được dispatch.

## Khi dùng

Dùng với job chỉ cần ID receipt và có thể retry. Nếu transaction rollback, job không nên được phát; nếu dispatch sau commit thất bại, cần outbox/dispatch monitoring cho độ bền cao hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->getContent()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent)
- [hash_hmac()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac)
- [hash_equals()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Inbox và idempotent processing / Dispatch và retry**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
