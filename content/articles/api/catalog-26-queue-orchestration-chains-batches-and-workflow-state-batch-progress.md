---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-batch-progress
title: Batch::progress()
summary: "Tra cứu Batch::progress(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, batch-progress]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# Batch::progress()

## Bản chất

`Batch::progress()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Batch lifecycle / Failure và persisted workflow state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$batch = Bus::findBatch($batchId);

return [
    'progress' => $batch?->progress(),
    'failed_jobs' => $batch?->failedJobs,
    'pending_jobs' => $batch?->pendingJobs,
];
// Output: UI/ops thấy queue progress; chưa thể suy ra số record business đã commit.
```

**Bản chất.** Batch metrics phản ánh job bookkeeping. Một job có thể process nhiều record, partial fail hoặc external side effect chưa settled.

**Khi dùng.** Expose qua admin/ops với authorization, thêm domain counters/checkpoints và tránh polling không giới hạn. `failedJobs` là signal điều tra, không phải error message public.

> [!NOTE]
> Khi kiểm tra, progress UI phải phân biệt job processed với record committed/verified; một job xử lý 1.000 record không được hiển thị như 1.000 business item nếu chưa có domain counter.

## Khi dùng

Expose qua admin/ops với authorization, thêm domain counters/checkpoints và tránh polling không giới hạn. `failedJobs` là signal điều tra, không phải error message public.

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
