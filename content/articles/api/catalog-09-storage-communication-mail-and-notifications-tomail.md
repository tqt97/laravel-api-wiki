---
id: catalog-09-storage-communication-mail-and-notifications-tomail
title: toMail()
summary: "Tra cứu toMail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, tomail]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# toMail()

## Bản chất

`toMail()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function toMail(object $notifiable): MailMessage
{
    return (new MailMessage)
        ->subject('Invoice ready')
        ->line('Invoice #'.$this->invoice->number);
}
// Output: MailMessage được đưa vào mail channel; provider render/delivery xảy ra sau đó.
```

**Bản chất.** `toMail()` tạo representation cho mail channel. Nó không gửi mail và không biết SMTP/provider acceptance.

**Khi dùng.** Dùng cho email notification có action/subject/template contract rõ. Giữ payload serializable và tránh lazy-loaded relation không ổn định khi queue.

> [!NOTE]
> Test subject/body/action bằng rendered message riêng; `toMail()` chạy thành công chưa chứng minh queue hoặc provider delivery.

## Khi dùng

Dùng cho email notification có action/subject/template contract rõ. Giữ payload serializable và tránh lazy-loaded relation không ổn định khi queue.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Notification::notify()](./catalog-09-storage-communication-mail-and-notifications-notification-notify)
- [Mail::to()->send()](./catalog-09-storage-communication-mail-and-notifications-mail-to-send)
- [via()](./catalog-09-storage-communication-mail-and-notifications-via)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/mail-and-notifications.md`.
- Bài nguồn: **Mail và Notifications**; context: **Chọn abstraction / Routing và payload theo channel**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
