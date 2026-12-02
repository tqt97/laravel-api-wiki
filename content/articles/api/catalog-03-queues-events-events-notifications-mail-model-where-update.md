---
id: catalog-03-queues-events-events-notifications-mail-model-where-update
title: Model::where(...)->update(...)
summary: "Tra cứu Model::where(...)->update(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, model-where-update]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Model::where(...)->update(...)

## Bản chất

`Model::where(...)->update(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Queued listener: retry, queue và failure callback / Model observers và event suppression**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
 $updated = User::query()->where('inactive', true)->update(['status' => 'archived']);
// Output: $updated là số row affected; model events/observers không chạy cho từng row.
```

**Bản chất.** Bulk `update()` phát SQL trực tiếp và không hydrate từng model, nên không chạy `saving/updating/updated` theo từng record.

**Khi dùng.** Dùng cho maintenance/bulk state change khi lifecycle side effect không cần chạy. Nếu cần observer, audit row hoặc per-model policy, lấy model theo chunk và xử lý explicit.

> [!NOTE]
> `$updated` chỉ là số row affected; không có model instance để chạy `updated` observer, cast-level mutation hay per-row policy. Nếu search/cache/audit là invariant, dùng chunk + explicit service hoặc bulk write kèm outbox riêng.

## Khi dùng

Dùng cho maintenance/bulk state change khi lifecycle side effect không cần chạy. Nếu cần observer, audit row hoặc per-model policy, lấy model theo chunk và xử lý explicit.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Queued listener: retry, queue và failure callback / Model observers và event suppression**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
