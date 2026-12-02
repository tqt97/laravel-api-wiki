---
id: catalog-27-events-observers-model-events-observers-and-dispatch-updated
title: updated
summary: "Tra cứu updated: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, updated]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# updated

## Bản chất

`updated` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::updated(function (Order $order): void {
    if ($order->wasChanged('status')) {
        OrderStatusChanged::dispatch($order->getKey(), $order->status);
    }
});

// Output: wasChanged() đọc diff sau UPDATE; dispatch vẫn cần after-commit/idempotency nếu đang trong transaction.
```

**Bản chất.** `updated` chạy sau UPDATE thành công; `wasChanged()` phản ánh attributes đã được persist trong statement. Nó không chạy cho `Order::where(...)->update(...)` theo per-model lifecycle vì model không được hydrate.

**Khi dùng.** Dùng cho invalidation hoặc phát intent có kiểm soát. Bulk path phải tự phát event/invalidation hoặc dùng domain service; đừng giả định observer bao phủ mọi write path.

> [!NOTE]
> Khi kiểm tra, test cả `$model->update()` và `Model::where(...)->update(...)`; chỉ path hydrate model mới có lifecycle event per record, bulk path phải có contract riêng.

## Khi dùng

Dùng cho invalidation hoặc phát intent có kiểm soát. Bulk path phải tự phát event/invalidation hoặc dùng domain service; đừng giả định observer bao phủ mọi write path.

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
