---
id: catalog-09-storage-communication-mail-and-notifications-notification-notify
title: Notification::notify()
summary: "Tra cứu Notification::notify(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, notification-notify]
related: [catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via, catalog-09-storage-communication-mail-and-notifications-tomail]
updated: 2026-12-02
---
# Notification::notify()

## Bản chất

`Notification::notify()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Bảng tổng quan API / Chọn abstraction**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->notify(new InvoiceReadyNotification($invoice));
// Output: notification intent được route qua via() của notification.
```

**Bản chất.** Notification là event-to-channel abstraction: cùng một event có thể phát mail, database, broadcast hoặc custom channel. `notify()` chưa phải provider delivery receipt.

**Khi dùng.** Dùng khi recipient và channel policy cần được mô hình hóa theo notifiable. Dùng Mailable khi message chỉ là email-specific.

> [!NOTE]
> Khi notification được queue hoặc phát lại, cần delivery record/idempotency policy nếu duplicate không chấp nhận được.

## Khi dùng

Dùng khi recipient và channel policy cần được mô hình hóa theo notifiable. Dùng Mailable khi message chỉ là email-specific.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Mail::to()->send()](./catalog-09-storage-communication-mail-and-notifications-mail-to-send)
- [via()](./catalog-09-storage-communication-mail-and-notifications-via)
- [toMail()](./catalog-09-storage-communication-mail-and-notifications-tomail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/mail-and-notifications.md`.
- Bài nguồn: **Mail và Notifications**; context: **Bảng tổng quan API / Chọn abstraction**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
