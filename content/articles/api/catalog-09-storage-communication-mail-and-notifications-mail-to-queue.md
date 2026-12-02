---
id: catalog-09-storage-communication-mail-and-notifications-mail-to-queue
title: Mail::to()->queue()
summary: "Tra cứu Mail::to()->queue(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, mail-to-queue]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# Mail::to()->queue()

## Bản chất

`Mail::to()->queue()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$mail = Mail::to($user)->queue(new InvoiceMail($invoice));
// Output: Mailable được dispatch vào queue; worker mới render/gọi provider.
```

**Bản chất.** `queue()` tách provider work khỏi request nhưng tạo trạng thái pending/retry/failed. Return/dispatch thành công không phải provider message ID.

**Khi dùng.** Dùng khi mailer chậm hoặc cần retry/backoff có quan sát.

> [!IMPORTANT]
> Queue retry có thể gửi trùng nếu provider timeout sau khi đã nhận message. Dùng idempotency key/delivery record hoặc reconciliation provider khi email nghiệp vụ quan trọng.

## Khi dùng

Dùng khi mailer chậm hoặc cần retry/backoff có quan sát.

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
