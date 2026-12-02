---
id: catalog-03-queues-events-events-notifications-mail-mailable-withsymfonymessage
title: Mailable::withSymfonyMessage(...)
summary: "Tra cứu Mailable::withSymfonyMessage(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mailable-withsymfonymessage]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mailable::withSymfonyMessage(...)

## Bản chất

`Mailable::withSymfonyMessage(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function withSymfonyMessage(Email $message): void
{
    $message->getHeaders()->addTextHeader('X-Workflow-ID', $this->workflowId);
}
// Output: transport message nhận header bổ sung trước khi gửi.
```

**Bản chất.** `withSymfonyMessage()` mở seam ở transport-level message; nó gắn mailable với Symfony Mailer implementation và không đổi delivery semantics.

**Khi dùng.** Dùng cho provider header/correlation ID khi API Mailable cấp cao không đủ. Giữ value server-controlled và test cả queued rendering.

> [!WARNING]
> Khi kiểm tra, header xuất hiện đúng trên Symfony message cả ở sync và queued rendering, không bị trùng khi retry render. Không đưa token/PII dư thừa vào header và không dùng transport hook để thực hiện domain mutation hoặc retry send.

## Khi dùng

Dùng cho provider header/correlation ID khi API Mailable cấp cao không đủ. Giữ value server-controlled và test cả queued rendering.

## Khi không dùng

Không đưa token/PII dư thừa vào header và không dùng transport hook để thực hiện domain mutation hoặc retry send.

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
