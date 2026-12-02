---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-skipifbatchcancelled
title: SkipIfBatchCancelled
summary: "Tra cứu SkipIfBatchCancelled: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, skipifbatchcancelled]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# SkipIfBatchCancelled

## Bản chất

`SkipIfBatchCancelled` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Batch lifecycle / Failure và persisted workflow state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function middleware(): array
{
    return [new SkipIfBatchCancelled];
}
// Output: job được bỏ qua khi batch đã cancelled theo middleware semantics.
```

**Bản chất.** Middleware giúp skip job batch cancelled trước khi handler chạy. Nó không undo side effect của job đã chạy và không thay domain cleanup.

**Khi dùng.** Dùng cho job thuần batch work có thể bỏ qua an toàn. Với job cần mark cancellation, release lease hoặc cleanup, xử lý explicit trong handler/workflow service.

> [!WARNING]
> Skip chỉ ngăn handler chạy theo middleware semantics; nó không phát compensation, không release external lease và không xóa output đã tạo bởi attempt trước.

## Khi dùng

Dùng cho job thuần batch work có thể bỏ qua an toàn. Với job cần mark cancellation, release lease hoặc cleanup, xử lý explicit trong handler/workflow service.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Bus::chain()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain)
- [PendingChain::catch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch)
- [Bus::batch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md`.
- Bài nguồn: **Chains, batches và workflow state**; context: **Batch lifecycle / Failure và persisted workflow state**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
