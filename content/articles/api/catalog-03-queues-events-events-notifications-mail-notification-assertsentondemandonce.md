---
id: catalog-03-queues-events-events-notifications-mail-notification-assertsentondemandonce
title: Notification::assertSentOnDemandOnce()
summary: "Tra cứu Notification::assertSentOnDemandOnce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, notification-assertsentondemandonce]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Notification::assertSentOnDemandOnce()

## Bản chất

`Notification::assertSentOnDemandOnce()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Mailables và transport / Assertion gửi đúng một lần**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();

Notification::route('mail', $address)->notify(new InvoiceReady($invoice));

Notification::assertSentOnDemandOnce(InvoiceReady::class);
// Output: fake xác nhận on-demand notification được dispatch đúng một lần.
```

**Bản chất.** Assertion này kiểm tra on-demand notifiable orchestration; nó không tự chứng minh address hợp lệ, được authorize hoặc provider đã accept.

**Khi dùng.** Dùng cùng assertion route/address khi service tạo recipient ngoài model. Không dùng nó thay rate limit, privacy check hoặc delivery reconciliation.

> [!WARNING]
> Address hợp lệ về syntax vẫn có thể là recipient sai quyền. Redact address trong log/test output và kiểm tra duplicate delivery ở provider boundary.

`Mail::assertSentOnce()` có cùng mục đích cho synchronous mailable; assertion dispatch một lần không chứng minh provider giao đúng một lần trong production.

## Khi dùng

Dùng cùng assertion route/address khi service tạo recipient ngoài model. Không dùng nó thay rate limit, privacy check hoặc delivery reconciliation.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Mailables và transport / Assertion gửi đúng một lần**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
