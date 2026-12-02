---
id: catalog-09-storage-communication-mail-and-notifications-shouldqueue
title: ShouldQueue
summary: "Tra cứu ShouldQueue: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Storage & Communication
language: PHP
source: Laravel Framework 13.x / api-catalog/09-storage-communication/mail-and-notifications.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, storage-communication, shouldqueue]
related: [catalog-09-storage-communication-mail-and-notifications-notification-notify, catalog-09-storage-communication-mail-and-notifications-mail-to-send, catalog-09-storage-communication-mail-and-notifications-via]
updated: 2026-12-02
---
# ShouldQueue

## Bản chất

`ShouldQueue` là API được tách riêng từ bài **Mail và Notifications**. Context nguồn: **Chọn abstraction / Routing và payload theo channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class InvoiceReadyNotification extends Notification implements ShouldQueue
{
    public int $tries = 3;
    public array $backoff = [10, 60, 300];
}
// Output: notification được dispatch nền; worker áp dụng retry/backoff theo job policy.
```

**Bản chất.** `ShouldQueue` đổi notification thành queued job. Payload phải serialize tại dispatch; delivery xảy ra sau request và có thể thất bại/retry.

**Khi dùng.** Dùng cho provider chậm, fan-out channel hoặc notification không cần blocking request.

> [!WARNING]
> Không giữ resource/closure/lazy relation không serialize được trong notification. Job success chỉ chứng minh code hoàn tất, không chứng minh người dùng nhận hoặc đọc message.

## Khi dùng

Dùng cho provider chậm, fan-out channel hoặc notification không cần blocking request.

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
