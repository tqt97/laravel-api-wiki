---
id: catalog-03-queues-events-broadcasting-and-realtime-presencechannel
title: PresenceChannel
summary: "Tra cứu PresenceChannel: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, presencechannel]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# PresenceChannel

## Bản chất

`PresenceChannel` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **`ShouldBroadcast` và `ShouldBroadcastNow` / Private, presence và encrypted channel**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return new PresenceChannel('rooms.'.$room->id);
// Output: subscriber hợp lệ nhận presence membership payload ngoài event broadcast.
```

**Bản chất.** `PresenceChannel` mở rộng private authorization để chia sẻ danh sách member/ join/leave state; membership payload cũng là dữ liệu cần bảo vệ.

**Khi dùng.** Dùng cho collaboration/chat khi client cần biết ai đang online. Chỉ trả identity/metadata tối thiểu và thiết kế behavior reconnect/leave rõ.

> [!WARNING]
> Test channel auth và payload membership với tenant khác. Presence không phải source of truth cho online state và không thay access control trên action.

Implicit model binding trong callback channel phụ thuộc tên/kiểu tham số và channel route setup; kiểm tra route model binding thật của ứng dụng. Có thể dùng ID rồi query có scope/authorization tường minh nếu cần kiểm soát 404 và tenant boundary.

| Channel | Ai subscribe | Dùng khi | Lưu ý |
| --- | --- | --- | --- |
| `Channel` public | Mọi client | Dữ liệu công khai | Không chứa PII, secret hoặc trạng thái riêng |
| `PrivateChannel` | User được authorize | Cập nhật của owner/tenant | Callback phải xác minh quyền trên resource cụ thể |
| `PresenceChannel` | User được authorize, nhận danh sách thành viên | Chat/cộng tác trực tuyến | Payload membership cũng là dữ liệu cần bảo vệ |
| Encrypted private | Client có shared encryption setup | Payload cần mã hóa ở tầng broadcast | Không thay TLS/key management; không che channel metadata |

Private channel authorization chỉ quyết định quyền subscribe. Nó không thay policy HTTP/domain action và không biến payload thành encrypted transport. Dùng TLS; không gửi credential hoặc thông tin không cần thiết.

## Khi dùng

Dùng cho collaboration/chat khi client cần biết ai đang online. Chỉ trả identity/metadata tối thiểu và thiết kế behavior reconnect/leave rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **`ShouldBroadcast` và `ShouldBroadcastNow` / Private, presence và encrypted channel**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
