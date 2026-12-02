---
id: catalog-27-events-observers-model-events-observers-and-dispatch-event
title: event()
summary: "Tra cứu event(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, event]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# event()

## Bản chất

`event()` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Observer và quiet mode / After commit và domain dispatch**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
event(new OrderPaid(
    orderId: $order->getKey(),
    occurredAt: now(),
));
// Output: event được publish tới listener; sync hay queue phụ thuộc listener contract.
```

**Bản chất.** `event()` publish một object event tới listeners đã đăng ký. Domain event nên là business fact nhỏ, serializable và versionable, không phụ thuộc trực tiếp vào Eloquent callback.

**Khi dùng.** Phát sau khi domain state transition hợp lệ; nếu đang trong transaction và event phải durable sau commit, dùng dispatch after commit hoặc outbox. Không đưa raw model/request vào payload.

> [!NOTE]
> Khi kiểm tra, event payload phải deserialize được ở worker/replay path và có version; listener sync/queued phải được phân biệt trong test vì delivery/durability khác nhau.

## Khi dùng

Phát sau khi domain state transition hợp lệ; nếu đang trong transaction và event phải durable sau commit, dùng dispatch after commit hoặc outbox. Không đưa raw model/request vào payload.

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
