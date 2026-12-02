---
id: catalog-03-queues-events-events-notifications-mail-event-fake
title: Event::fake()
summary: "Tra cứu Event::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-fake]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Event::fake()

## Bản chất

`Event::fake()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::fake([OrderPaid::class]);

$service->markOrderPaid($order);
// Output: OrderPaid bị chặn khỏi listener thật và được ghi lại trong fake dispatcher.
```

**Bản chất.** `Event::fake()` thay dispatcher thật bằng fake trong phạm vi test, nên event được ghi nhận nhưng listener không chạy. Nó không mô phỏng queue, broadcast, transaction commit hay provider side effect.

**Khi dùng.** Dùng để cô lập orchestration của service và giới hạn event cần fake bằng allowlist. Khi muốn kiểm tra listener thật, dùng `fakeFor()`/`except()` có chọn lọc hoặc chạy handler ở test riêng.

> [!NOTE]
> Cài fake trước call path cần kiểm tra và assert cả nhánh listener không được gọi. Fake toàn bộ event rồi assert downstream là test sai tầng; cần tách assertion dispatch khỏi worker/provider integration test.

## Khi dùng

Dùng để cô lập orchestration của service và giới hạn event cần fake bằng allowlist. Khi muốn kiểm tra listener thật, dùng `fakeFor()`/`except()` có chọn lọc hoặc chạy handler ở test riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Event dispatch và listener / Queued listener: retry, queue và failure callback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
