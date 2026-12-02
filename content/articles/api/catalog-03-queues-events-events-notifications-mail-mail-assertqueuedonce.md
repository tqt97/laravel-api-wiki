---
id: catalog-03-queues-events-events-notifications-mail-mail-assertqueuedonce
title: Mail::assertQueuedOnce()
summary: "Tra cứu Mail::assertQueuedOnce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-assertqueuedonce]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::assertQueuedOnce()

## Bản chất

`Mail::assertQueuedOnce()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Mailables và transport / Assertion gửi đúng một lần**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::fake();

$service->sendInvoice($invoice);

Mail::assertQueuedOnce(InvoiceReady::class);
// Output: fake xác nhận orchestration queue đúng một lần; provider thật không được gọi.
```

**Bản chất.** `assertQueuedOnce()` kiểm tra fake đã ghi nhận đúng một queued mailable class trong test. Nó không kiểm tra worker, MIME, provider acceptance hoặc delivery count ngoài production.

**Khi dùng.** Dùng để khóa invariant “service chỉ enqueue một lần” khi duplicate dispatch là bug. Assert recipient/queue/delay riêng nếu chúng là contract của service.

> [!WARNING]
> Provider timeout sau khi nhận message vẫn có thể làm worker retry; assertion pass không chứng minh exactly-once delivery. Cần delivery key/provider idempotency và reconciliation nếu email quan trọng.

## Khi dùng

Dùng để khóa invariant “service chỉ enqueue một lần” khi duplicate dispatch là bug. Assert recipient/queue/delay riêng nếu chúng là contract của service.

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
