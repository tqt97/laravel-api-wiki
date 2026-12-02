---
id: catalog-27-events-observers-model-events-observers-and-dispatch-updating
title: updating
summary: "Tra cứu updating: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, updating]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updated]
updated: 2026-12-02
---
# updating

## Bản chất

`updating` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::updating(function (Order $order): void {
    if ($order->isDirty('status') && $order->status === 'paid') {
        $order->paid_at ??= now();
    }
});

$order->update(['status' => 'paid']);
// Output: isDirty() kiểm tra thay đổi trước khi UPDATE; paid_at được thêm vào cùng statement persistence.
```

**Bản chất.** `updating` chạy trước UPDATE và có thể thay đổi model attributes. `isDirty()` phản ánh state trong memory so với original snapshot, không phải database row sau commit.

**Khi dùng.** Dùng để enforce invariant nhỏ trong model lifecycle. Với state transition quan trọng, kết hợp transaction/lock/Policy/database constraint; không dựa event để bảo vệ bulk update hoặc concurrent writer.

> [!WARNING]
> `isDirty()` chỉ là snapshot trong memory của model hiện tại. Hai writer đồng thời có thể cùng thấy state cũ; invariant cạnh tranh cần lock/constraint/domain transition.

## Khi dùng

Dùng để enforce invariant nhỏ trong model lifecycle. Với state transition quan trọng, kết hợp transaction/lock/Policy/database constraint; không dựa event để bảo vệ bulk update hoặc concurrent writer.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updated](./catalog-27-events-observers-model-events-observers-and-dispatch-updated)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
