---
id: catalog-03-queues-events-events-notifications-mail-event-defer
title: Event::defer()
summary: "Tra cứu Event::defer(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, event-defer]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# Event::defer()

## Bản chất

`Event::defer()` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Queued listener: retry, queue và failure callback / Model observers và event suppression**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::defer(function () use ($payload): void {
    $user = User::create($payload['user']);
    $user->posts()->createMany($payload['posts']);
});
// Output: events phát sinh trong closure được defer tới khi closure kết thúc thành công.
```

**Bản chất.** `Event::defer()` gom event dispatch trong closure và phát sau khi closure kết thúc; nó không bao bọc DB transaction và không tạo outbox.

**Khi dùng.** Dùng khi một use case tạo nhiều model liên quan và listener cần thấy tập dữ liệu hoàn chỉnh. Kết hợp `DB::transaction()` nếu các write phải atomic.

> [!NOTE]
> Closure throw trước khi kết thúc sẽ không tạo cùng semantics với một event đã publish; nested defer còn phụ thuộc outer scope. `defer()` chỉ gom dispatch trong memory của call path, không persist event và không thay transaction/outbox.

Observers gom `created`, `updated`, `deleted`, `restored` và các lifecycle callbacks theo model. Dùng chúng cho phản ứng gắn với persistence; tránh nhét orchestration nghiệp vụ lớn vào observer vì nó khiến side effects khó lần theo.

Bulk query như `Model::where(...)->update(...)` không hydrate và phát model event theo từng row. `saveQuietly()`/`withoutEvents()` bỏ các listener tương ứng; chúng không phải tối ưu vô hại nếu observer đang giữ invariant hay side effect bắt buộc.

Khi use case tạo nhiều model liên quan và listener cần thấy toàn bộ tập sau khi tạo, Laravel 13 có `Event::defer()`:

```php
Event::defer(function () use ($payload): void {
    $user = User::create($payload['user']);
    $user->posts()->createMany($payload['posts']);
});
// Output: listener của các event trong closure chạy sau khi closure hoàn tất thành công.
```

Events trong closure được dispatch sau khi closure kết thúc; nếu closure ném exception thì deferred events không được dispatch. Đây không phải DB transaction: nếu một insert lỗi mà không có transaction, các write trước đó vẫn có thể commit. Dùng `DB::transaction()` cho atomic writes; `Event::defer()` chỉ điều khiển thời điểm listener chạy sau khi đủ related rows được tạo.

## Khi dùng

Dùng khi một use case tạo nhiều model liên quan và listener cần thấy tập dữ liệu hoàn chỉnh. Kết hợp `DB::transaction()` nếu các write phải atomic.

## Khi không dùng

Dùng chúng cho phản ứng gắn với persistence; tránh nhét orchestration nghiệp vụ lớn vào observer vì nó khiến side effects khó lần theo.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Queued listener: retry, queue và failure callback / Model observers và event suppression**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
