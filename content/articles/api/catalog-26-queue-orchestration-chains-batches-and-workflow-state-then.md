---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-then
title: then()
summary: "Tra cứu then(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, then]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# then()

## Bản chất

`then()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Chain lifecycle / Batch lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::batch($jobs)
    ->then(function (Batch $batch): void {
        ExportRun::markCompleted($batch->id);
    })
    ->dispatch();

// Output: callback chỉ chạy khi batch hoàn tất theo failure policy, không phải khi mọi business side effect đã verified.
```

**Bản chất.** `then()` là success callback của batch. “All jobs successful” chỉ là queue state; provider acceptance, file durability hoặc downstream settlement có thể còn chưa được verify.

**Khi dùng.** Dùng để chuyển workflow state hoặc dispatch bước verify, không gửi irreversible side effect mà không có idempotency. Callback phải ngắn và có thể chạy lại.

> [!WARNING]
> `then()` chỉ chứng minh queue bookkeeping đạt success policy. Provider settlement, file durability hoặc downstream index vẫn cần verification riêng trước khi mark business completed.

## Khi dùng

Dùng để chuyển workflow state hoặc dispatch bước verify, không gửi irreversible side effect mà không có idempotency. Callback phải ngắn và có thể chạy lại.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Bus::chain()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain)
- [PendingChain::catch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch)
- [Bus::batch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md`.
- Bài nguồn: **Chains, batches và workflow state**; context: **Chain lifecycle / Batch lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
