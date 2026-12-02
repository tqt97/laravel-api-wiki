---
id: catalog-09-storage-communication-mail-and-notifications-mail-to-send
title: Mail::to()->send()
summary: "Tra cứu Mail::to()->send(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, mail-to-send]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-via, catalog-09-storage-communication-mail-and-notifications-tomail]
updated: 2026-12-02
---
# Mail::to()->send()

## Bản chất

`Mail::to()->send()` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Bảng tổng quan API / Chọn abstraction**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::to($user)->send(new InvoiceMail($invoice));
// Output: application gọi provider synchronously; request chỉ hoàn tất sau khi mailer trả kết quả/throw.
```

**Bản chất.** `send()` render và gửi Mailable trong call stack hiện tại. Provider timeout hoặc exception đi trực tiếp về request/command.

**Khi dùng.** Dùng cho tác vụ nhỏ, admin command hoặc khi caller thực sự cần biết provider call đã trả về trước khi tiếp tục.

> [!WARNING]
> Không dùng sync send trong latency-sensitive request nếu provider chậm. Provider response cũng không chứng minh người nhận đã mở email.

## Khi dùng

Dùng cho tác vụ nhỏ, admin command hoặc khi caller thực sự cần biết provider call đã trả về trước khi tiếp tục.

## Khi không dùng

> [!WARNING] > Không dùng sync send trong latency-sensitive request nếu provider chậm.

## API liên quan

- [Notification::notify()](./catalog-09-storage-communication-mail-and-notifications-notification-notify)
- [via()](./catalog-09-storage-communication-mail-and-notifications-via)
- [toMail()](./catalog-09-storage-communication-mail-and-notifications-tomail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/09-storage-communication/mail-and-notifications.md`.
- Bài nguồn: **Mail và Notifications**; context: **Bảng tổng quan API / Chọn abstraction**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
