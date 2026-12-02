---
id: catalog-09-storage-communication-mail-and-notifications-notification-route
title: Notification::route()
summary: "Tra cứu Notification::route(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, notification-route]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# Notification::route()

## Bản chất

`Notification::route()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Notification::route('mail', $user->email)
    ->notify(new InvoiceReadyNotification($invoice));
// Output: notification được gửi tới on-demand mail route; không resolve User model làm notifiable.
```

**Bản chất.** `route()` tạo on-demand notifiable với route address trực tiếp. Nó không tự cung cấp policy, locale, tenant context hoặc preference từ User model.

**Khi dùng.** Dùng cho recipient không có model hoặc system address đã được validate/allowlist.

> [!NOTE]
> Validate address và chống data exfiltration trước khi route. Nếu cần user policy/locale/audit, notify model thay vì route raw.

## Khi dùng

Dùng cho recipient không có model hoặc system address đã được validate/allowlist.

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
