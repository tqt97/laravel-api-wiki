---
id: catalog-27-events-observers-model-events-observers-and-dispatch-shouldhandleeventsaftercommit
title: ShouldHandleEventsAfterCommit
summary: "Tra cứu ShouldHandleEventsAfterCommit: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, shouldhandleeventsaftercommit]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# ShouldHandleEventsAfterCommit

## Bản chất

`ShouldHandleEventsAfterCommit` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Observer và quiet mode / After commit và domain dispatch**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class SendInvoiceCreatedMail implements ShouldQueue, ShouldHandleEventsAfterCommit
{
    public function __construct(public int $invoiceId) {}

    public function handle(): void
    {
        Mail::to(Invoice::findOrFail($this->invoiceId)->customer)
            ->queue(new InvoiceCreatedMail($this->invoiceId));
    }
}

// Output: queued listener chỉ được xử lý sau transaction commit; retry vẫn có thể lặp mail nếu không dedupe.
```

**Bản chất.** Interface yêu cầu queued event listener chờ transaction commit trước khi được xử lý. Nếu transaction rollback, listener không được dispatch theo after-commit semantics.

**Khi dùng.** Dùng khi listener đọc row cần transaction commit. Listener vẫn cần idempotency, retry policy, unique notification/dedupe và failure handling; after-commit không phải exactly-once.

> [!WARNING]
> Khi kiểm tra, rollback không để listener xử lý row như đã committed; queue retry sau worker crash phải không gửi duplicate mail ngoài dedupe contract.

## Khi dùng

Dùng khi listener đọc row cần transaction commit. Listener vẫn cần idempotency, retry policy, unique notification/dedupe và failure handling; after-commit không phải exactly-once.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Observer và quiet mode / After commit và domain dispatch**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
