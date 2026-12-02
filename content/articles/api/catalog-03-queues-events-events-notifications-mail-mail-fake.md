---
id: catalog-03-queues-events-events-notifications-mail-mail-fake
title: Mail::fake()
summary: "Tra cứu Mail::fake(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, mail-fake]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Mail::fake()

## Bản chất

`Mail::fake()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Notifications: channel, queue và locale / Mailables và transport**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Mail::fake();
$service->sendInvoice($invoice);
// Output: mail transport bị fake; provider thật không được gọi.
```

**Bản chất.** `Mail::fake()` chặn transport và lưu sent/queued mailable để assertion; nó không render/validate provider protocol như production.

**Khi dùng.** Dùng feature test cho recipient, queue và mailable class; thêm provider sandbox/contract test cho MIME, attachment và auth.

> [!NOTE]
> Khi kiểm tra, `Mail::fake()` phải được gọi trước action; `queue()` chỉ làm tăng queued fake, `send()` chỉ làm tăng sent fake, còn recipient/delay phải được assert riêng. Attachment MIME, auth provider và timeout sau khi provider nhận phải test ở sandbox.

| API | Kết quả/hành vi | Chọn khi |
| --- | --- | --- |
| `Mail::to(...)->send($mailable)` | Gửi đồng bộ | Tác vụ nhỏ, chấp nhận thời gian provider trong request |
| `queue($mailable)` | Dispatch mail job | Gửi bất đồng bộ, cần queue worker |
| `later($when, $mailable)` | Dispatch có delay | Hẹn gửi; cần xử lý cancel/duplicate theo nghiệp vụ |
| `Mailable::withSymfonyMessage(...)` | Tùy biến message transport-level | Chỉ khi API cấp cao không đủ; khóa vào transport implementation |
| `Mail::fake()` / `assertQueued` / `assertSent` | Kiểm thử mail orchestration | Không thay provider integration test |

Nhiều mail recipient không có nghĩa là gửi nguyên tử: provider có thể nhận một phần hoặc timeout sau khi đã nhận. Với retry, thiết kế email idempotency ở cấp nghiệp vụ (outbox/delivery record/provider key nếu hỗ trợ). Không log body/header nhạy cảm.

## Khi dùng

Dùng feature test cho recipient, queue và mailable class; thêm provider sandbox/contract test cho MIME, attachment và auth.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Notifications: channel, queue và locale / Mailables và transport**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
