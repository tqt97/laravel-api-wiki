---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-batch-cancel
title: Batch::cancel()
summary: "Tra cứu Batch::cancel(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, batch-cancel]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# Batch::cancel()

## Bản chất

`Batch::cancel()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Batch lifecycle / Failure và persisted workflow state**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$batch = Bus::findBatch($batchId);

if ($batch && $batch->pendingJobs > 0) {
    $batch->cancel();
}
// Output: batch được đánh dấu cancelled; job đang chạy không tự rollback hoặc bị kill giữa side effect.
```

**Bản chất.** `cancel()` chuyển batch state sang cancelled để job chưa chạy có thể bị bỏ qua theo worker semantics. Job đã bắt đầu vẫn phải tự xử lý cancellation an toàn.

**Khi dùng.** Dùng khi user/admin hủy workflow hoặc circuit breaker dừng fan-out. Ghi actor/reason, cleanup partial output và giữ audit; không coi cancel là compensation.

> [!WARNING]
> Khi kiểm tra, cancel trước khi job bắt đầu phải skip work; cancel trong lúc side effect phải để handler kết thúc/reconcile, không giả định `cancel()` kill process hay rollback mutation.

## Khi dùng

Dùng khi user/admin hủy workflow hoặc circuit breaker dừng fan-out. Ghi actor/reason, cleanup partial output và giữ audit; không coi cancel là compensation.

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
