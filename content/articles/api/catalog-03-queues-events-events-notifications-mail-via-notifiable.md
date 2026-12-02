---
id: catalog-03-queues-events-events-notifications-mail-via-notifiable
title: via($notifiable)
summary: "Tra cứu via($notifiable): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, via-notifiable]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# via($notifiable)

## Bản chất

`via($notifiable)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function via(object $notifiable): array
{
    return $notifiable->prefersSms()
        ? ['vonage']
        : ['mail', 'database'];
}
// Output: mỗi notifiable được chọn channel theo preference của chính nó.
```

**Bản chất.** `via()` là bước resolve channel cho từng notifiable; nó quyết định fan-out nào được tạo, không phải authorization check và cũng không phải delivery result. Cùng một notification có thể tạo graph channel khác nhau cho hai recipient.

**Khi dùng.** Dùng cho preference/eligibility đã được resolve từ server, ví dụ user chọn email hoặc SMS. Giữ method thuần và ổn định; không gọi provider hoặc mutate domain state trong lúc chọn channel.

> [!WARNING]
> Khi kiểm tra, recipient A có `['mail', 'database']` còn recipient B có `['vonage']`, và failure của mail không được tự suy diễn là database notification cũng fail. Nếu channel selection phụ thuộc state thay đổi, ghi delivery plan/version để retry không gửi sai kênh.

## Khi dùng

Dùng cho preference/eligibility đã được resolve từ server, ví dụ user chọn email hoặc SMS. Giữ method thuần và ổn định; không gọi provider hoặc mutate domain state trong lúc chọn channel.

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
