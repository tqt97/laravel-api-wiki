---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-batch-add
title: Batch::add()
summary: "Tra cứu Batch::add(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, batch-add]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# Batch::add()

## Bản chất

`Batch::add()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Batch lifecycle / Failure và persisted workflow state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function handle(): void
{
    $batch = $this->batch();

    if ($batch && ! $batch->cancelled()) {
        $batch->add(
            collect($this->nextPageIds())->map(
                fn (int $id) => new RebuildProductSearch($id)
            )->all()
        );
    }
}
// Output: batch mở rộng động theo discovered work; cần cap tổng job và chống enqueue trùng.
```

**Bản chất.** `add()` bổ sung job vào batch đang chạy, phù hợp discover/paginate work. Nó làm progress denominator thay đổi và tăng rủi ro runaway fan-out.

**Khi dùng.** Chỉ add từ batch job phù hợp, kiểm tra cancellation, giới hạn page/total/tenant và dedupe ID. Persist discovery cursor để retry không add cùng job vô hạn.

> [!WARNING]
> Khi kiểm tra, retry discovery từ cùng cursor không được enqueue trùng; tổng job phải bị giới hạn và khi quota đạt phải chuyển workflow sang terminal/error state rõ.

## Khi dùng

Chỉ add từ batch job phù hợp, kiểm tra cancellation, giới hạn page/total/tenant và dedupe ID. Persist discovery cursor để retry không add cùng job vô hạn.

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
