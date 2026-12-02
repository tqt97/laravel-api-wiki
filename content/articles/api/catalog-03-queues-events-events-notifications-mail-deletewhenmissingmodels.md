---
id: catalog-03-queues-events-events-notifications-mail-deletewhenmissingmodels
title: #[DeleteWhenMissingModels]
summary: "Tra cứu #[DeleteWhenMissingModels]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, deletewhenmissingmodels]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# #[DeleteWhenMissingModels]

## Bản chất

`#[DeleteWhenMissingModels]` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[DeleteWhenMissingModels]
final class InvoiceReady implements ShouldQueue
{
    public function __construct(public Invoice $invoice) {}
}
// Output: job bị xóa khi model serialize không còn tồn tại theo attribute semantics.
```

**Bản chất.** Attribute chọn behavior bỏ queued notification khi model liên quan missing; nó không nên che mất dữ liệu bắt buộc cho audit/payment.

**Khi dùng.** Dùng khi resource bị xóa thì notification không còn giá trị. Với compliance/audit, dùng failure path hoặc snapshot primitive rõ ràng.

> [!WARNING]
> Khi kiểm tra, model missing làm queued notification bị bỏ theo policy, trong khi tenant scope sai hoặc retry policy không được nuốt thành success. “Đã xóa job” không phải “đã xử lý thành công”; cần metric để phân biệt dropped notification.

## Khi dùng

Dùng khi resource bị xóa thì notification không còn giá trị. Với compliance/audit, dùng failure path hoặc snapshot primitive rõ ràng.

## Khi không dùng

``` **Bản chất.** Attribute chọn behavior bỏ queued notification khi model liên quan missing; nó không nên che mất dữ liệu bắt buộc cho audit/payment.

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
