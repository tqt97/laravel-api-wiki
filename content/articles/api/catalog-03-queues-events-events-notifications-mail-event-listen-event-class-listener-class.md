---
id: catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class
title: Event::listen(Event::class, Listener::class)
summary: "Tra cứu Event::listen(Event::class, Listener::class): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-listen-event-class-listener-class]
related: [catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch, catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit]
updated: 2026-12-02
---
# Event::listen(Event::class, Listener::class)

## Bản chất

`Event::listen(Event::class, Listener::class)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Bảng tổng quan API / Event dispatch và listener**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::listen(OrderPaid::class, RebuildOrderProjection::class);

OrderPaid::dispatch($order);
// Output: listener được resolve và gọi theo event registration; thứ tự listener không phải delivery guarantee.
```

**Bản chất.** `Event::listen()` đăng ký mapping event → listener trong dispatcher hiện tại. Registration chỉ quyết định ai được gọi khi event dispatch; nó không tạo durable log, không bảo đảm thứ tự giữa nhiều listener và không tự biến listener thành queued work.

**Khi dùng.** Dùng cho registration động hoặc bootstrap mapping có chủ đích. Với listener cố định, ưu tiên discovery/provider convention để manifest deterministic; listener cần bất đồng bộ thì implement `ShouldQueue` riêng.

> [!NOTE]
> Khi kiểm tra, một lần dispatch chỉ tạo một lần listener invocation dù provider được boot lại; listener phải nhận đúng event class. Không đăng ký mapping phụ thuộc request/user state, vì worker và HTTP process có lifecycle khác nhau.

## Khi dùng

Dùng cho registration động hoặc bootstrap mapping có chủ đích. Với listener cố định, ưu tiên discovery/provider convention để manifest deterministic; listener cần bất đồng bộ thì implement `ShouldQueue` riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)
- [ShouldQueueAfterCommit](./catalog-03-queues-events-events-notifications-mail-shouldqueueaftercommit)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Bảng tổng quan API / Event dispatch và listener**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
