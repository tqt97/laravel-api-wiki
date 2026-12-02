---
id: catalog-27-events-observers-model-events-observers-and-dispatch-saving
title: saving
summary: "Tra cứu saving: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, saving]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# saving

## Bản chất

`saving` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::saving(function (Invoice $invoice): void {
    $invoice->normalized_customer = Str::lower(trim($invoice->customer_name));
});

static::saved(function (Invoice $invoice): void {
    AuditLog::record('invoice.persisted', ['invoice_id' => $invoice->getKey()]);
});
// Output: saving chạy trước cả INSERT/UPDATE; saved chạy sau statement persistence cho cả hai path.
```

**Bản chất.** `saving`/`saved` bao phủ cả create và update, trong khi `creating`/`updating` chỉ nhắm một loại write. `saving` có thể chặn persistence bằng exception; `saved` chỉ chứng minh statement đã thành công, không chứng minh outer transaction đã commit.

**Khi dùng.** Dùng cho normalization hoặc instrumentation chung cho cả insert/update. Nếu logic chỉ áp dụng create/update hoặc cần biết field nào đổi, chọn event hẹp hơn; không gọi external provider trong `saved` trước commit.

> [!WARNING]
> Khi kiểm tra, test cả create và update, exception ở `saving`, rollback sau `saved` và bulk update. Bulk query không hydrate từng model nên không được coi là đã chạy `saving`/`saved`.

## Khi dùng

Dùng cho normalization hoặc instrumentation chung cho cả insert/update. Nếu logic chỉ áp dụng create/update hoặc cần biết field nào đổi, chọn event hẹp hơn; không gọi external provider trong `saved` trước commit.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
