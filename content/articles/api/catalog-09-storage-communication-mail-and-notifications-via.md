---
id: catalog-09-storage-communication-mail-and-notifications-via
title: via()
summary: "Tra cứu via(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, via]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-tomail]
updated: 2026-12-02
---
# via()

## Bản chất

`via()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function via(object $notifiable): array
{
    return $notifiable->prefers_sms
        ? ['database', SmsChannel::class]
        : ['mail', 'database'];
}
// Output: Laravel gọi payload method tương ứng cho từng channel được chọn.
```

**Bản chất.** `via()` trả danh sách channel cho một notifiable. Đây là routing policy của notification; method có thể được gọi trong lúc serialize/queue.

**Khi dùng.** Chọn channel theo recipient preference hoặc notification type, sau khi policy dữ liệu đã rõ.

> [!WARNING]
> Giữ `via()` thuần, nhanh và không gọi provider. `via()` không authorize recipient và không phải delivery receipt; channel authorization phải nằm ở channel layer.

## Khi dùng

Chọn channel theo recipient preference hoặc notification type, sau khi policy dữ liệu đã rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Notification::notify()](./catalog-09-storage-communication-mail-and-notifications-notification-notify)
- [Mail::to()->send()](./catalog-09-storage-communication-mail-and-notifications-mail-to-send)
- [toMail()](./catalog-09-storage-communication-mail-and-notifications-tomail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/mail-and-notifications.md`.
- Bài nguồn: **Mail và Notifications**; context: **Chọn abstraction / Routing và payload theo channel**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
