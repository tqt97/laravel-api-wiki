---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-shouldqueue
title: ShouldQueue
summary: "Tra cứu ShouldQueue: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, shouldqueue]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals]
updated: 2026-12-02
---
# ShouldQueue

## Bản chất

`ShouldQueue` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Inbox và idempotent processing / Dispatch và retry**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class ProcessWebhook implements ShouldQueue
{
    public function __construct(public int $receiptId) {}

    public function handle(): void
    {
        WebhookProcessor::fromReceipt($this->receiptId)->process();
    }
}

// Output: HTTP request chỉ ghi receipt; business side effect chạy ở worker có retry/monitoring.
```

**Bản chất.** `ShouldQueue` tách xử lý nặng khỏi request lifecycle. Worker có thể chết sau side effect nhưng trước khi ghi trạng thái hoàn tất, nên handler phải idempotent và state transition phải có điều kiện.

**Khi dùng.** Job tải receipt theo ID, lock/claim trạng thái `received -> processing`, kiểm tra duplicate và ghi `processed` sau side effect. Cấu hình retry/backoff/dead-letter theo loại lỗi; không retry validation/conflict vô hạn.

> [!WARNING]
> Queue retry là at-least-once execution. Nó không tự ngăn charge, email hoặc fulfillment bị lặp.

## Khi dùng

Job tải receipt theo ID, lock/claim trạng thái `received -> processing`, kiểm tra duplicate và ghi `processed` sau side effect. Cấu hình retry/backoff/dead-letter theo loại lỗi; không retry validation/conflict vô hạn.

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
