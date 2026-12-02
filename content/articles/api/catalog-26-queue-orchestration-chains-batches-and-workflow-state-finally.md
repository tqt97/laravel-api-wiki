---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-finally
title: finally()
summary: "Tra cứu finally(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, finally]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# finally()

## Bản chất

`finally()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Chain lifecycle / Batch lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::batch($jobs)
    ->catch(function (Batch $batch, Throwable $exception): void {
        ExportRun::recordFailure($batch->id, $exception->getMessage());
    })
    ->finally(function (Batch $batch): void {
        ExportRun::recordTerminalMetrics($batch->id, $batch->failedJobs);
    })
    ->dispatch();

// Output: catch xử lý failure path; finally chạy ở terminal lifecycle để ghi metrics/audit.
```

**Bản chất.** Callback được serialize/chạy qua queue lifecycle và có thể gặp retry. Không capture request, DB connection, authenticated user hoặc mutable service state từ lúc dispatch.

**Khi dùng.** Truyền batch ID, load state canonical trong callback và dùng unique/dedupe key cho notification/outbox. Không assume callback nằm trong transaction của các job.

> [!NOTE]
> Khi kiểm tra, `finally()` phải ghi terminal metrics một lần theo dedupe key dù `catch()` hoặc worker callback retry; không capture request/user/DB connection từ lúc dispatch.

## Khi dùng

Truyền batch ID, load state canonical trong callback và dùng unique/dedupe key cho notification/outbox. Không assume callback nằm trong transaction của các job.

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
