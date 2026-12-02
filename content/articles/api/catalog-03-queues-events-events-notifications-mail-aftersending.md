---
id: catalog-03-queues-events-events-notifications-mail-aftersending
title: afterSending()
summary: "Tra cứu afterSending(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, aftersending]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# afterSending()

## Bản chất

`afterSending()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function afterSending(object $notifiable, string $channel, mixed $response): void
{
    DeliveryMetric::record($this->deliveryId, $channel, $response);
}
// Output: callback của notification nhận response sau channel send để ghi telemetry cục bộ.
```

**Bản chất.** `afterSending()` là hook gắn trên notification cho post-send telemetry; nó chạy trong flow notification và không phải queue callback độc lập hay transaction boundary.

**Khi dùng.** Dùng cho metric/context nhỏ, không dùng để thực hiện domain mutation, gửi notification khác hoặc quyết định retry. Tách side effect nghiệp vụ sang listener/outbox có delivery contract riêng.

> [!NOTE]
> Nếu telemetry throw hoặc timeout, có thể làm flow notification fail sau provider call. Bắt lỗi/đẩy metric non-blocking phù hợp và không suy ra retry an toàn từ hook này.

## Khi dùng

Dùng cho metric/context nhỏ, không dùng để thực hiện domain mutation, gửi notification khác hoặc quyết định retry. Tách side effect nghiệp vụ sang listener/outbox có delivery contract riêng.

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
