---
id: catalog-03-queues-events-events-notifications-mail-mail-assertsentonce
title: Mail::assertSentOnce()
summary: "Tra cứu Mail::assertSentOnce(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-assertsentonce]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::assertSentOnce()

## Bản chất

`Mail::assertSentOnce()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Mailables và transport / Assertion gửi đúng một lần**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::fake();

$service->sendInvoiceSynchronously($invoice);

Mail::assertSentOnce(InvoiceReady::class);
// Output: fake xác nhận mailable được gửi qua orchestration sync đúng một lần.
```

**Bản chất.** `assertSentOnce()` kiểm tra fake đã ghi nhận một synchronous mailable; nó không chạy transport thật và không kiểm tra provider response/MIME.

**Khi dùng.** Dùng khi service chủ ý dùng `send()` và muốn khóa số lần gọi transport trong test. Nếu flow dùng `queue()`/`later()`, dùng assertion queued tương ứng để không kiểm tra sai contract.

> [!NOTE]
> Synchronous fake pass không loại trừ provider timeout sau accept hoặc retry ở caller. Tách provider sandbox test và delivery idempotency khỏi orchestration assertion.

## Khi dùng

Dùng khi service chủ ý dùng `send()` và muốn khóa số lần gọi transport trong test. Nếu flow dùng `queue()`/`later()`, dùng assertion queued tương ứng để không kiểm tra sai contract.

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
