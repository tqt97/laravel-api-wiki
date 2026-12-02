---
id: catalog-09-storage-communication-mail-and-notifications-notification-fake
title: Notification::fake()
summary: "Tra cứu Notification::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, notification-fake]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# Notification::fake()

## Bản chất

`Notification::fake()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::fake();
$user->notify(new InvoiceReadyNotification($invoice));
Notification::assertSentTo($user, InvoiceReadyNotification::class);
// Output: assertion pass nghĩa là notification intent được phát tới recipient trong test.
```

**Bản chất.** Fake thay channel manager và ghi nhận lời gọi; nó chặn network/provider delivery và không render đầy đủ message như production.

**Khi dùng.** Dùng feature test để kiểm tra recipient, class, channel routing và notification count.

> [!WARNING]
> Fake không chứng minh template render, queue serialization, provider response, retry hoặc delivery. Những boundary đó cần test riêng bằng rendered message, queue fake/integration và provider contract.

## Khi dùng

Dùng feature test để kiểm tra recipient, class, channel routing và notification count.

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
