---
id: catalog-03-queues-events-events-notifications-mail-queueable
title: queueable(...)
summary: "Tra cứu queueable(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/events-notifications-mail.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, queueable]
related: [catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class, catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch, catalog-03-queues-events-events-notifications-mail-event-dispatch]
updated: 2026-12-02
---
# queueable(...)

## Bản chất

`queueable(...)` là API được tách riêng từ bài **Events, Notifications và Mail**. Context nguồn: **Event dispatch và listener / Queued listener: retry, queue và failure callback**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Event::listen(queueable(function (OrderPaid $event): void {
    RebuildOrderProjection::for($event->orderId);
})->onConnection('redis')->onQueue('domain-events')->catch(
    function (OrderPaid $event, Throwable $exception): void {
        ReportListenerFailure::for($event->orderId, $exception);
    }
));
// Output: closure listener được enqueue vào connection/queue đã chọn; catch chạy sau khi retry cạn.
```

**Bản chất.** `queueable()` biến closure listener thành queued listener có thể cấu hình connection, queue, delay và failure callback. Nó tiện cho consumer nhỏ nhưng không có class riêng để chứa policy phức tạp, versioning hoặc dependency rõ ràng.

**Khi dùng.** Dùng cho listener ngắn, local và ít tái sử dụng. Khi logic có retry policy, authorization/context, test nhiều nhánh hoặc cần observability riêng, tạo listener class implement `ShouldQueue` để contract được nhìn thấy rõ.

> [!NOTE]
> `catch()` là failure hook sau retry, không phải transaction rollback và không tự retry lần nữa. Ghi failure metadata có idempotency; không gửi cùng side effect lần hai từ callback nếu chưa có delivery key.

Listener implement `ShouldQueue` có thể khai báo `tries`, `backoff`, `retryUntil`, `maxExceptions`, `timeout` như job; chọn cửa sổ theo loại lỗi. Ví dụ `tries` cao nhưng `maxExceptions` thấp cho phép chờ/release vì quota mà vẫn dừng sớm khi dependency liên tục ném exception. Mọi listener retry phải idempotent vì worker có thể chết sau side effect trước khi ACK.

Với listener closure ít cần tái sử dụng, `queueable()` phù hợp khi connection, queue và failure callback đã được cấu hình rõ trong registration; nếu logic lớn dần, chuyển sang listener class để tránh policy bị ẩn trong closure.

Event discovery có thể cache bằng `php artisan event:cache` (hoặc deployment `optimize`) và xóa bằng `event:clear`; chạy sau khi code listener mới đã được deploy. `event:list` hữu ích kiểm tra listener manifest khi event không được xử lý. Closure đăng ký thủ công vẫn thuộc bootstrap code, không biến thành discovered class listener.

Với event liên quan ghi DB:

```php
// Event class implements ShouldDispatchAfterCommit.
DB::transaction(function () use ($order) {
    $order->markPaid();
    OrderPaid::dispatch($order); // event có ShouldDispatchAfterCommit
});
// Output: event chỉ được dispatch sau commit; rollback không tạo event cho listener.
```

Dispatch sau commit tránh consumer đọc trạng thái chưa commit, nhưng vẫn có cửa sổ mất event nếu process chết sau commit. Khi cần đảm bảo publication, ghi outbox row cùng transaction rồi publish/retry riêng.

## Khi dùng

Dùng cho listener ngắn, local và ít tái sử dụng. Khi logic có retry policy, authorization/context, test nhiều nhánh hoặc cần observability riêng, tạo listener class implement `ShouldQueue` để contract được nhìn thấy rõ.

## Khi không dùng

Với listener closure ít cần tái sử dụng, `queueable()` phù hợp khi connection, queue và failure callback đã được cấu hình rõ trong registration; nếu logic lớn dần, chuyển sang listener class để tránh policy bị ẩn trong closure. ``` Dispatch sau commit tránh consumer đọc trạng thái chưa commit, nhưng vẫn có cửa sổ mất event nếu process chết sau commit.

## API liên quan

- [Event::listen(Event::class, Listener::class)](./catalog-03-queues-events-events-notifications-mail-event-listen-event-class-listener-class)
- [OrderPaid::dispatch()](./catalog-03-queues-events-events-notifications-mail-orderpaid-dispatch)
- [Event::dispatch(...)](./catalog-03-queues-events-events-notifications-mail-event-dispatch)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/events-notifications-mail.md`.
- Bài nguồn: **Events, Notifications và Mail**; context: **Event dispatch và listener / Queued listener: retry, queue và failure callback**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
