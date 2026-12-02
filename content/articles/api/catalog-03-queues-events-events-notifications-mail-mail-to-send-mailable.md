---
id: catalog-03-queues-events-events-notifications-mail-mail-to-send-mailable
title: Mail::to(...)->send($mailable)
summary: "Tra cứu Mail::to(...)->send($mailable): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-to-send-mailable]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::to(...)->send($mailable)

## Bản chất

`Mail::to(...)->send($mailable)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::to($user->email)->send(new InvoiceReady($invoice));
// Output: mailable được render và gửi đồng bộ; provider latency nằm trong request.
```

**Bản chất.** `send()` thực hiện transport trong call path hiện tại; exception/provider timeout trả trực tiếp cho caller nhưng không chứng minh người nhận đã đọc.

**Khi dùng.** Chỉ dùng cho flow nhỏ có deadline đủ rộng. Email nghiệp vụ thường nên queue để tách latency và retry khỏi HTTP request.

> [!NOTE]
> Khi kiểm tra, `send()` truyền exception/timeout về caller, nhưng timeout sau khi provider nhận vẫn là trạng thái không chắc chắn và có thể retry trùng. Không log rendered body/header chứa PII hoặc secret.

## Khi dùng

Chỉ dùng cho flow nhỏ có deadline đủ rộng. Email nghiệp vụ thường nên queue để tách latency và retry khỏi HTTP request.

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
