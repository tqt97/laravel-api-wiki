---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch
title: PendingChain::catch()
summary: "Tra cứu PendingChain::catch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, pendingchain-catch]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures]
updated: 2026-12-02
---
# PendingChain::catch()

## Bản chất

`PendingChain::catch()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Hai execution model / Chain lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::chain([
    new ChargeOrder($orderId),
    new FulfillOrder($orderId),
])->catch(function (Throwable $exception) use ($orderId): void {
    OrderWorkflow::markFailed($orderId, $exception->getMessage());
})->dispatch();

// Output: failure callback nhận lỗi chain; callback phải chịu được retry/duplicate và không gửi alert lặp vô hạn.
```

**Bản chất.** `catch()` đăng ký failure callback cho chain. Nó không compensate side effect đã hoàn tất ở job trước và không chạy trong cùng transaction với job gây lỗi.

**Khi dùng.** Chỉ ghi workflow state/outbox hoặc schedule compensation idempotent. Redact exception trước khi lưu/log; phân biệt lỗi retryable với business rejection.

> [!IMPORTANT]
> Khi kiểm tra, callback chạy lại với cùng chain failure không được tạo duplicate notification/compensation; exception phải map thành retryable hay terminal state rõ ràng.

## Khi dùng

Chỉ ghi workflow state/outbox hoặc schedule compensation idempotent. Redact exception trước khi lưu/log; phân biệt lỗi retryable với business rejection.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Bus::chain()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain)
- [Bus::batch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch)
- [allowFailures()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md`.
- Bài nguồn: **Chains, batches và workflow state**; context: **Hai execution model / Chain lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
