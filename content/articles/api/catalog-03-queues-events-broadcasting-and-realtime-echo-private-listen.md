---
id: catalog-03-queues-events-broadcasting-and-realtime-echo-private-listen
title: Echo.private(...).listen(...)
summary: "Tra cứu Echo.private(...).listen(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, echo-private-listen]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# Echo.private(...).listen(...)

## Bản chất

`Echo.private(...).listen(...)` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Sanctum SPA và route authorize channel / Client: xử lý sự kiện như một tín hiệu**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```js
Echo.private(`orders.${orderId}`)
    .listen('.order.status-changed', ({ order_id, status, version }) => {
        if (order_id !== orderId || version <= renderedVersion) return;

        renderedVersion = version;
        updateVisibleStatus(status);
    });
// Output: client chỉ áp dụng event đúng resource và version mới hơn snapshot hiện tại.
```

**Bản chất.** `private()` tạo subscription cần server authorization; `listen()` đăng ký handler theo event name public contract. Đây là stream best-effort, không phải replayable event log và không tự loại event cũ/trùng.

**Khi dùng.** Dùng cho UI realtime khi payload có resource identity và version/sequence để client reconcile. Sau reconnect hoặc phát hiện gap, tải snapshot từ HTTP/read model rồi đăng ký tiếp stream.

> [!NOTE]
> Không cập nhật UI chỉ vì event đến sau; kiểm tra `order_id`, tenant context ở server và version/sequence ở client. Không đặt credential dài hạn vào event payload hoặc query URL của subscription.

Trong hệ thống quan trọng, thêm `event_id`/version/sequence vào payload và bỏ qua event cũ/trùng. Sau reconnect, refresh snapshot qua HTTP thay vì giả định đã nhận đủ event. Optimistic UI cần reconcile với response server.

## Khi dùng

Dùng cho UI realtime khi payload có resource identity và version/sequence để client reconcile. Sau reconnect hoặc phát hiện gap, tải snapshot từ HTTP/read model rồi đăng ký tiếp stream.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Sanctum SPA và route authorize channel / Client: xử lý sự kiện như một tín hiệu**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
