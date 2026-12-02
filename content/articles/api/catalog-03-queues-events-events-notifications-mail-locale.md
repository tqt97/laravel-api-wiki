---
id: catalog-03-queues-events-events-notifications-mail-locale
title: locale()
summary: "Tra cứu locale(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, locale]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# locale()

## Bản chất

`locale()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->notify((new InvoiceReady($invoice))
    ->locale('vi'));
// Output: notification chọn locale `vi` cho lần gửi này.
```

**Bản chất.** `locale()` override locale của notification cho recipient/call hiện tại; nó không thay locale fallback, template translation key hoặc consent policy.

**Khi dùng.** Dùng khi locale đã được resolve từ server/user preference. Không nhận locale tùy ý từ client nếu có thể gây template injection hoặc cross-tenant content.

> [!NOTE]
> Khi kiểm tra, notification chọn locale override khi có giá trị, rồi fallback theo locale đã cấu hình khi không có override; queued notification vẫn phải giữ locale qua serialization. Locale đúng chỉ chọn nội dung ngôn ngữ, không chứng minh notification được gửi.

## Khi dùng

Dùng khi locale đã được resolve từ server/user preference. Không nhận locale tùy ý từ client nếu có thể gây template injection hoặc cross-tenant content.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Model observers và event suppression / Notifications: channel, queue và locale**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
