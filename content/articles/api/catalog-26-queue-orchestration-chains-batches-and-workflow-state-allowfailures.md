---
id: catalog-26-queue-orchestration-chains-batches-and-workflow-state-allowfailures
title: allowFailures()
summary: "Tra cứu allowFailures(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queue Orchestration
language: PHP
source: Laravel Framework 13.x / api-catalog/26-queue-orchestration/chains-batches-and-workflow-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queue-orchestration, allowfailures]
related: [catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-chain, catalog-26-queue-orchestration-chains-batches-and-workflow-state-pendingchain-catch, catalog-26-queue-orchestration-chains-batches-and-workflow-state-bus-batch]
updated: 2026-12-02
---
# allowFailures()

## Bản chất

`allowFailures()` là API được tách riêng từ bài **Chains, batches và workflow state**. Context nguồn: **Chain lifecycle / Batch lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$batch = Bus::batch($jobs)
    ->name('send-statements')
    ->allowFailures()
    ->finally(fn (Batch $batch) => StatementRun::record($batch->id, $batch->failedJobs));

$batch->dispatch();
// Output: job lỗi không tự hủy các job còn lại; finalizer phải phân biệt partial success.
```

**Bản chất.** `allowFailures()` thay đổi batch failure policy: batch tiếp tục khi job fail. Nó không biến failed job thành successful và không tự retry business failure.

**Khi dùng.** Dùng khi mỗi item độc lập và cần xử lý phần còn lại. Ghi failed IDs/reason, retry có chọn lọc và quyết định domain state `completed`, `partial` hay `failed` rõ ràng.

> [!IMPORTANT]
> Khi kiểm tra, một item fail không được làm mất failed ID/reason; final state phải khác nhau giữa all-success, partial-success và all-failed, không chỉ dựa vào batch `finished()`.

## Khi dùng

Dùng khi mỗi item độc lập và cần xử lý phần còn lại. Ghi failed IDs/reason, retry có chọn lọc và quyết định domain state `completed`, `partial` hay `failed` rõ ràng.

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
