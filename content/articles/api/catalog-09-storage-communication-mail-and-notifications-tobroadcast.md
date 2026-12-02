---
id: catalog-09-storage-communication-mail-and-notifications-tobroadcast
title: toBroadcast()
summary: "Tra cứu toBroadcast(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, tobroadcast]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# toBroadcast()

## Bản chất

`toBroadcast()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function toBroadcast(object $notifiable): BroadcastMessage
{
    return new BroadcastMessage([
        'invoice_id' => $this->invoice->id,
        'version' => 1,
    ]);
}
// Output: broadcast payload được gửi tới channel; client nhận theo schema đã công bố.
```

**Bản chất.** `toBroadcast()` tạo payload cho broadcast channel. Việc client nhận được còn phụ thuộc channel authorization, broadcaster, connection và consumer compatibility.

**Khi dùng.** Dùng cho realtime UI cần event nhỏ, versioned và có client fallback.

> [!WARNING]
> Không đưa toàn model hoặc secret vào broadcast. Test channel auth, reconnect/replay và client xử lý version mismatch riêng với serializer test.

## Khi dùng

Dùng cho realtime UI cần event nhỏ, versioned và có client fallback.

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
