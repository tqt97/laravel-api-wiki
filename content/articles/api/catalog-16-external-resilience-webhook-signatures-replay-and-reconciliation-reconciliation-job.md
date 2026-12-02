---
id: catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-reconciliation-job
title: Reconciliation job
summary: "Tra cứu Reconciliation job: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / External Resilience
language: PHP
source: Laravel Framework 13.x / api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, external-resilience, reconciliation-job]
related: [catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac, catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals]
updated: 2026-12-02
---
# Reconciliation job

## Bản chất

`Reconciliation job` là API được tách riêng từ bài **Webhook: xác minh chữ ký, chống replay và đối soát**. Context nguồn: **Dispatch và retry / Reconciliation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$remote = $provider->getEvent($receipt->event_id);

if ($remote->status !== $receipt->remote_status) {
    $receipt->update([
        'remote_status' => $remote->status,
        'reconciled_at' => now(),
    ]);
}

// Output: local state được so với provider khi delivery bị mất hoặc kết quả request là unknown.
```

**Bản chất.** Reconciliation lấy source of truth bên ngoài hoặc canonical business state để giải quyết khoảng mơ hồ; nó không phải retry mù cùng một request.

**Khi dùng.** Cần giới hạn thời gian, rate limit, correlation ID, audit reason và conflict policy. Chỉ tự động sửa state khi invariant đã rõ; trường hợp payload khác, amount khác hoặc provider không trả event phải chuyển manual review.

> [!IMPORTANT]
> Reconciliation phải idempotent: chạy cùng một cửa sổ nhiều lần không được tạo thêm refund, fulfillment hoặc ledger entry. Khi kiểm tra, số side effect mới bằng 0 khi receipt đã ở trạng thái terminal hợp lệ.

## Khi dùng

Cần giới hạn thời gian, rate limit, correlation ID, audit reason và conflict policy. Chỉ tự động sửa state khi invariant đã rõ; trường hợp payload khác, amount khác hoặc provider không trả event phải chuyển manual review.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [$request->getContent()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-request-getcontent)
- [hash_hmac()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-hmac)
- [hash_equals()](./catalog-16-external-resilience-webhook-signatures-replay-and-reconciliation-hash-equals)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/16-external-resilience/webhook-signatures-replay-and-reconciliation.md`.
- Bài nguồn: **Webhook: xác minh chữ ký, chống replay và đối soát**; context: **Dispatch và retry / Reconciliation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
