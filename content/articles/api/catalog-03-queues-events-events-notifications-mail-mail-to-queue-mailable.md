---
id: catalog-03-queues-events-events-notifications-mail-mail-to-queue-mailable
title: Mail::to(...)->queue($mailable)
summary: "Tra cứu Mail::to(...)->queue($mailable): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-to-queue-mailable]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::to(...)->queue($mailable)

## Bản chất

`Mail::to(...)->queue($mailable)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::to($user->email)->queue(new InvoiceReady($invoice));
// Output: mail job được enqueue; worker sẽ render/send sau.
```

**Bản chất.** `queue()` serialize mailable/job và tách delivery khỏi request; recipient/model state có thể thay đổi trước lúc worker xử lý.

**Khi dùng.** Dùng cho email không cần response chờ provider. Snapshot primitive cần thiết, chọn queue riêng và thiết kế idempotency/reconciliation.

> [!NOTE]
> `queue()` chỉ ghi ý định gửi vào queue; mailable có thể hydrate state khác lúc enqueue và worker có thể retry sau timeout mơ hồ. Snapshot dữ liệu cần thiết, không serialize secret, và lưu delivery key nếu duplicate email có hậu quả.

## Khi dùng

Dùng cho email không cần response chờ provider. Snapshot primitive cần thiết, chọn queue riêng và thiết kế idempotency/reconciliation.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Notifications: channel, queue và locale / Mailables và transport**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
