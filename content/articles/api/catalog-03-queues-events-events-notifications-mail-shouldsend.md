---
id: catalog-03-queues-events-events-notifications-mail-shouldsend
title: shouldSend()
summary: "Tra cứu shouldSend(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, shouldsend]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# shouldSend()

## Bản chất

`shouldSend()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Model observers và event suppression / Notifications: channel, queue và locale**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function shouldSend(object $notifiable, string $channel): bool
{
    return $channel !== 'mail' || $this->invoice->isStillPayable();
}
// Output: channel mail bị veto nếu invoice đã không còn payable tại thời điểm worker xử lý.
```

**Bản chất.** `shouldSend()` là re-check trước channel delivery, thường chạy sau enqueue nên state có thể khác lúc dispatch. Nó không phải authorization policy tổng quát và không chống duplicate delivery.

**Khi dùng.** Dùng để hủy notification đã stale như invoice void/unsubscribe. Ghi reason/metric khi trả false để phân biệt business veto với provider failure.

> [!WARNING]
> Khi kiểm tra, notification stale bị veto ở đúng channel khi worker xử lý, nhưng hai job đồng thời vẫn có thể cùng vượt predicate. `shouldSend()` chỉ là business gate; cần delivery key/unique constraint/provider idempotency để chống gửi trùng.

## Khi dùng

Dùng để hủy notification đã stale như invoice void/unsubscribe. Ghi reason/metric khi trả false để phân biệt business veto với provider failure.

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
