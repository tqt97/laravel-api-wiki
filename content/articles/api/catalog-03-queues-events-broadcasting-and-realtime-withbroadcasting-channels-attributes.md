---
id: catalog-03-queues-events-broadcasting-and-realtime-withbroadcasting-channels-attributes
title: withBroadcasting($channels, $attributes)
summary: "Tra cứu withBroadcasting($channels, $attributes): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, withbroadcasting-channels-attributes]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# withBroadcasting($channels, $attributes)

## Bản chất

`withBroadcasting($channels, $attributes)` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Private, presence và encrypted channel / Sanctum SPA và route authorize channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Application::configure(basePath: dirname(__DIR__))
    ->withBroadcasting(
        __DIR__.'/../routes/channels.php',
        ['prefix' => 'api', 'middleware' => ['api', 'auth:sanctum']],
    )
    ->create();
// Output: channel authorization route được đăng ký với prefix/middleware đã chọn.
```

**Bản chất.** `withBroadcasting()` đăng ký route dùng để authorize private/presence channel trong bootstrap application. Prefix và middleware của route này phải khớp với auth endpoint mà Echo gọi; nó không tự sửa cookie, CORS hay policy callback.

**Khi dùng.** Dùng cho Laravel application cần kiểm soát rõ middleware của broadcast auth route, đặc biệt Sanctum SPA. Chỉ đăng ký route một lần để tránh hai endpoint `/broadcasting/auth` có middleware khác nhau.

> [!WARNING]
> Route trả `401` có thể do session/CORS/stateful domain chứ không phải channel policy. Kiểm tra `route:list`, cookie/CSRF và middleware trước khi nới callback channel thành `true`.

SPA dùng Sanctum session cookie có thể authenticate API nhưng vẫn bị 401 khi gọi broadcast authorization endpoint: route mặc định thường đi qua middleware web/session, trong khi SPA cần stateful API middleware và `auth:sanctum`. Dùng `withBroadcasting()` để đăng ký channel routes với middleware phù hợp; không đăng ký route `channels` lần hai trong `withRouting()`.

Browser vẫn phải gửi session credentials/CSRF theo cấu hình Sanctum SPA và CORS. Nếu dùng bearer token thay session, xác nhận auth guard, token abilities và channel policy riêng. Không nới channel callback thành `return true` để chữa lỗi 401; kiểm tra route registration, cookie/stateful domains, middleware và policy theo thứ tự.

Ví dụ trên thêm prefix `api`, do đó auth route thường là `/api/broadcasting/auth`; cấu hình `authEndpoint` của Echo/client tương ứng và xác nhận route thực bằng `php artisan route:list`. Nếu bỏ prefix thì dùng URL thực tế mà ứng dụng đăng ký. Event gọi `toOthers()` phải dùng trait `InteractsWithSockets`; nếu không, bỏ `toOthers()` hoặc thêm trait vào event class.

## Khi dùng

Dùng cho Laravel application cần kiểm soát rõ middleware của broadcast auth route, đặc biệt Sanctum SPA. Chỉ đăng ký route một lần để tránh hai endpoint `/broadcasting/auth` có middleware khác nhau.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Private, presence và encrypted channel / Sanctum SPA và route authorize channel**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
