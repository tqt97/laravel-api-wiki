---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-batch-cancelled
title: Batch::cancelled()
summary: "Tra cứu Batch::cancelled(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, batch-cancelled]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# Batch::cancelled()

## Bản chất

`Batch::cancelled()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Batch lifecycle / Failure và persisted workflow state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function handle(): void
{
    if ($this->batch()?->cancelled()) {
        return;
    }

    $this->processChunkIdempotently();
}
// Output: job không bắt đầu work mới khi batch đã cancelled; side effect trước check vẫn cần reconcile.
```

**Bản chất.** `cancelled()` là read của persisted batch state tại thời điểm job kiểm tra. Có race giữa check và side effect, nên đây không phải lock/atomic cancellation.

**Khi dùng.** Check trước và trong loop dài, chunk work nhỏ, idempotent và có state transition. Nếu cancellation phải ngăn tuyệt đối mutation, cần domain lock/lease ngoài batch flag.

> [!IMPORTANT]
> Race tiêu chí kiểm chứng: cancellation xảy ra giữa `cancelled()` và commit phải được xử lý bằng domain state/lease; boolean check đơn lẻ không phải atomic cancellation guarantee.

## Khi dùng

Check trước và trong loop dài, chunk work nhỏ, idempotent và có state transition. Nếu cancellation phải ngăn tuyệt đối mutation, cần domain lock/lease ngoài batch flag.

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
