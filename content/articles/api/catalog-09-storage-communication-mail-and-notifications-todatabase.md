---
id: catalog-09-storage-communication-mail-and-notifications-todatabase
title: toDatabase()
summary: "Tra cứu toDatabase(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, todatabase]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# toDatabase()

## Bản chất

`toDatabase()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function toDatabase(object $notifiable): array
{
    return [
        'invoice_id' => $this->invoice->id,
        'version' => 1,
    ];
}
// Output: dữ liệu serializable được ghi vào database notifications theo schema ứng dụng.
```

**Bản chất.** `toDatabase()` tạo data cho database notification, không phải arbitrary model snapshot. Schema và version của payload là contract client/UI.

**Khi dùng.** Dùng cho inbox/in-app notification cần query, đọc/unread và retention policy.

> [!IMPORTANT]
> Payload phải nhỏ, serializable và không chứa secret/PII dư thừa. Migration/schema, index, pruning và duplicate policy phải được thiết kế ngoài method.

## Khi dùng

Dùng cho inbox/in-app notification cần query, đọc/unread và retention policy.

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
