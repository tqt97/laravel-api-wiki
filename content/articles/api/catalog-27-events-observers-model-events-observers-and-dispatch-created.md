---
id: catalog-27-events-observers-model-events-observers-and-dispatch-created
title: created
summary: "Tra cứu created: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, created]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-updating, catalog-27-events-observers-model-events-observers-and-dispatch-updated]
updated: 2026-12-02
---
# created

## Bản chất

`created` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::created(function (Invoice $invoice): void {
    AuditLog::record('invoice.created', [
        'invoice_id' => $invoice->getKey(),
    ]);
});

// Output: hook thấy primary key sau INSERT; audit call vẫn nằm trong transaction hiện tại nếu có.
```

**Bản chất.** `created` chạy sau INSERT thành công và model có identity. Nếu outer transaction rollback sau đó, hook đã chạy nhưng row/audit DB có thể không còn.

**Khi dùng.** Dùng cho phản ứng DB-local có thể rollback cùng transaction. Với email, webhook, search sync hoặc provider call, ghi outbox/dispatch after commit thay vì gọi trực tiếp.

> [!IMPORTANT]
> Khi kiểm tra, tạo model trong transaction rồi rollback; hook có thể đã chạy nhưng row không còn. External side effect không được coi `created` là bằng chứng commit.

## Khi dùng

Dùng cho phản ứng DB-local có thể rollback cùng transaction. Với email, webhook, search sync hoặc provider call, ghi outbox/dispatch after commit thay vì gọi trực tiếp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)
- [updated](./catalog-27-events-observers-model-events-observers-and-dispatch-updated)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
