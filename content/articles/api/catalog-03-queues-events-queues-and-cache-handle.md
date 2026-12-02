---
id: catalog-03-queues-events-queues-and-cache-handle
title: handle()
summary: "Tra cứu handle(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/queues-and-cache.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, handle]
related: [catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name, catalog-03-queues-events-queues-and-cache-onconnection-connection, catalog-03-queues-events-queues-and-cache-delay-when]
updated: 2026-12-02
---
# handle()

## Bản chất

`handle()` là API được tách riêng từ bài **Queue, event dispatch và cache coordination**. Context nguồn: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function handle(): void
{
    $invoice = Invoice::query()->findOrFail($this->invoiceId);
    $this->project($invoice);
}
// Output: worker gọi handle(); exception làm job fail/retry theo policy.
```

**Bản chất.** `handle()` là entrypoint của job execution. Nó có thể chạy nhiều lần, bị timeout hoặc bị kill sau side effect; không được xem một lần gọi là exactly-once.

**Khi dùng.** Đặt orchestration nhỏ trong job và đẩy domain mutation vào service/transaction. Resolve lại model/state trong worker thay vì tin snapshot lúc dispatch.

> [!NOTE]
> Khi kiểm tra, success chỉ ACK sau side effect, exception trước/sau side effect và timeout đều có thể dẫn tới redelivery. Nếu `handle()` gọi provider, dùng idempotency key hoặc reconciliation để retry không tạo duplicate.

## Khi dùng

Đặt orchestration nhỏ trong job và đẩy domain mutation vào service/transaction. Resolve lại model/state trong worker thay vì tin snapshot lúc dispatch.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Job::dispatch(...)->onQueue($name)](./catalog-03-queues-events-queues-and-cache-job-dispatch-onqueue-name)
- [->onConnection($connection)](./catalog-03-queues-events-queues-and-cache-onconnection-connection)
- [->delay($when)](./catalog-03-queues-events-queues-and-cache-delay-when)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/queues-and-cache.md`.
- Bài nguồn: **Queue, event dispatch và cache coordination**; context: **Payload job, model serialization và missing model / Retry, timeout và uniqueness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
