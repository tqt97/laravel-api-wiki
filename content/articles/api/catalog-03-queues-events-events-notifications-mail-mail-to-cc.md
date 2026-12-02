---
id: catalog-03-queues-events-events-notifications-mail-mail-to-cc
title: Mail::to(...)->cc(...)
summary: "Tra cứu Mail::to(...)->cc(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-to-cc]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::to(...)->cc(...)

## Bản chất

`Mail::to(...)->cc(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::to($user->email)
    ->cc($manager->email)
    ->queue(new InvoiceReady($invoice));
// Output: mailable được enqueue với primary recipient và CC recipient trong cùng message intent.
```

**Bản chất.** `cc()` thêm recipient vào message envelope của mailable; nó không tạo một queued job độc lập cho từng địa chỉ và không đảm bảo provider phân phối nguyên tử cho toàn bộ recipient.

**Khi dùng.** Dùng khi các địa chỉ thực sự thuộc cùng email intent và có quyền xem cùng nội dung. Nếu mỗi recipient có consent, locale hoặc retry policy khác nhau, tách thành notification/channel delivery riêng.

> [!WARNING]
> Khi kiểm tra, `to`, `cc`, header và rendered content không làm lộ dữ liệu cho người không có quyền; provider có thể accept một phần recipient rồi timeout. Không dùng `cc()` để mô phỏng fan-out có policy độc lập hoặc gửi dữ liệu tenant chéo.

## Khi dùng

Dùng khi các địa chỉ thực sự thuộc cùng email intent và có quyền xem cùng nội dung. Nếu mỗi recipient có consent, locale hoặc retry policy khác nhau, tách thành notification/channel delivery riêng.

## Khi không dùng

Không dùng `cc()` để mô phỏng fan-out có policy độc lập hoặc gửi dữ liệu tenant chéo.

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
