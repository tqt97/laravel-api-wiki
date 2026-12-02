---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain
title: Bus::chain()
summary: "Tra cứu Bus::chain(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, bus-chain]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures]
updated: 2026-12-02
---
# Bus::chain()

## Bản chất

`Bus::chain()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Hai execution model / Chain lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Bus::chain([
    new PrepareImport($importId),
    new StoreImportRows($importId),
    new FinalizeImport($importId),
])->dispatch();

// Output: job sau chỉ được dispatch khi job trước hoàn tất thành công theo chain semantics.
```

**Bản chất.** Chain lưu dependency giữa các job và dispatch tuần tự. Payload của từng job phải serialize được; chain failure chặn phần còn lại cho tới khi có recovery/replay policy.

**Khi dùng.** Dùng khi thứ tự là invariant: prepare trước process, process trước finalize. Mỗi job phải repeat-safe vì retry một job không đồng nghĩa toàn chain được rollback.

> [!WARNING]
> Khi kiểm tra, làm job giữa fail sau khi job trước đã commit; chain phải chặn job sau nhưng không được giả định side effect của job trước biến mất.

## Khi dùng

Dùng khi thứ tự là invariant: prepare trước process, process trước finalize. Mỗi job phải repeat-safe vì retry một job không đồng nghĩa toàn chain được rollback.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingChain::catch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch)
- [Bus::batch()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch)
- [allowFailures()](./catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md`.
- Bài nguồn: **Chains, batches và workflow state**; context: **Hai execution model / Chain lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
