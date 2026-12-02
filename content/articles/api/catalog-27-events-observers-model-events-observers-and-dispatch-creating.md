---
id: catalog-27-events-observers-model-events-observers-and-dispatch-creating
title: creating
summary: "Tra cứu creating: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, creating]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating, catalog-27-events-observers-model-events-observers-and-dispatch-updated]
updated: 2026-12-02
---
# creating

## Bản chất

`creating` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected static function booted(): void
{
    static::creating(function (Invoice $invoice): void {
        $invoice->number ??= InvoiceNumber::nextForTenant($invoice->tenant_id);
    });
}

$invoice = Invoice::create(['tenant_id' => $tenantId]);
// Output: number được gán trước INSERT; lỗi trong hook chặn create và không tạo row.
```

**Bản chất.** `creating` chạy trước INSERT khi model còn dirty và có thể chưa có primary key. Hook có thể chuẩn hóa attribute hoặc chặn persistence bằng exception.

**Khi dùng.** Dùng cho invariant cục bộ, default cần dựa model state hoặc chuẩn hóa field. Nếu tạo số cần uniqueness dưới cạnh tranh, vẫn phải có database unique constraint và retry collision; event không thay constraint.

> [!WARNING]
> Khi kiểm tra, hai request tạo cùng candidate phải vẫn bị database unique constraint xử lý; `creating` không được xem là lock hoặc guarantee chống race.

## Khi dùng

Dùng cho invariant cục bộ, default cần dựa model state hoặc chuẩn hóa field. Nếu tạo số cần uniqueness dưới cạnh tranh, vẫn phải có database unique constraint và retry collision; event không thay constraint.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)
- [updated](./catalog-27-events-observers-model-events-observers-and-dispatch-updated)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
