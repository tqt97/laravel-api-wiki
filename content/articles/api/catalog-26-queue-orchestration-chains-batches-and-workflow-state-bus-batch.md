---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch
title: Bus::batch()
summary: "Tra cứu Bus::batch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, bus-batch]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures]
updated: 2026-12-02
---
# Bus::batch()

## Bản chất

`Bus::batch()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Chain lifecycle / Batch lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$batch = Bus::batch([
    new RebuildProductSearch($productIds[0]),
    new RebuildProductSearch($productIds[1]),
])
    ->name('rebuild-products')
    ->dispatch();

// Output: batch record lưu total/pending/processed/failed state và các job có thể chạy song song.
```

**Bản chất.** Batch tạo persisted metadata và fan-out jobs. Order giữa các job không phải guarantee trừ khi application tự thiết kế dependency.

**Khi dùng.** Dùng cho independent items, reindex, export chunks hoặc fan-out work. Giới hạn batch size/concurrency theo DB/provider capacity; business completion cần state riêng nếu partial success quan trọng.

> [!WARNING]
> Khi kiểm tra, hai job trong cùng batch không được được coi là ordered; nếu domain cần thứ tự, phải dùng chain/dependency hoặc state transition riêng.

## Khi dùng

Dùng cho independent items, reindex, export chunks hoặc fan-out work. Giới hạn batch size/concurrency theo DB/provider capacity; business completion cần state riêng nếu partial success quan trọng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Bus::chain()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain)
- [PendingChain::catch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch)
- [allowFailures()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md`.
- Bài nguồn: **Chains, batches và workflow state**; context: **Chain lifecycle / Batch lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
