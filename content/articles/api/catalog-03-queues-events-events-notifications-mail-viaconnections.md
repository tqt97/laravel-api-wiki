---
id: catalog-03-queues-events-events-notifications-mail-viaconnections
title: viaConnections()
summary: "Tra cứu viaConnections(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, viaconnections]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# viaConnections()

## Bản chất

`viaConnections()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function viaConnections(): array
{
    return ['mail' => 'redis', 'database' => 'sync'];
}
// Output: mỗi channel được route tới queue connection riêng theo notification contract.
```

**Bản chất.** `viaConnections()` chọn queue connection theo channel; mail có thể dùng Redis trong khi database notification chạy sync. Nó không chọn queue name và không thay provider retry policy.

**Khi dùng.** Dùng khi channel có backend/throughput khác nhau. Connection name phải là server configuration và worker phải chạy cùng topology.

> [!NOTE]
> Khi kiểm tra, mail job mang connection `redis`, database notification mang connection `sync`; không được suy ra delivery từ metadata này. Connection đúng vẫn không chứng minh queue có worker hoặc channel delivery thành công.

## Khi dùng

Dùng khi channel có backend/throughput khác nhau. Connection name phải là server configuration và worker phải chạy cùng topology.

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
