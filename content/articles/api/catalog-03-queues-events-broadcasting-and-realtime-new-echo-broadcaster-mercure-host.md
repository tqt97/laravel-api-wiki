---
id: catalog-03-queues-events-broadcasting-and-realtime-new-echo-broadcaster-mercure-host
title: new Echo({ broadcaster: 'mercure', host })
summary: "Tra cứu new Echo({ broadcaster: 'mercure', host }): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Queues & Events
language: PHP
source: Laravel Framework 13.x / api-catalog/03-queues-events/broadcasting-and-realtime.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, queues-events, new-echo-broadcaster-mercure-host]
related: [catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast, catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow]
updated: 2026-12-02
---
# new Echo({ broadcaster: 'mercure', host })

## Bản chất

`new Echo({ broadcaster: 'mercure', host })` là API được tách riêng từ bài **Broadcasting và cập nhật realtime**. Context nguồn: **Client: xử lý sự kiện như một tín hiệu / Mercure connector trong Laravel Echo**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```js
window.Echo = new Echo({
    broadcaster: 'mercure',
    host: import.meta.env.VITE_MERCURE_HUB_URL,
});
// Output: Echo dùng Mercure connector và EventSource để subscribe tới hub đã cấu hình.
```

**Bản chất.** Mercure connector dùng browser `EventSource` cho server-sent events; server publish URL và browser subscribe URL có thể là hai endpoint khác nhau. Connector không cung cấp replay/durability nếu client mất kết nối ngoài cơ chế hub/app đã thiết kế.

**Khi dùng.** Dùng khi mô hình một chiều server → browser và hạ tầng đã có Mercure hub. Cấu hình `MERCURE_URL` cho server publish, `MERCURE_PUBLIC_URL`/Vite host cho browser; kiểm tra CORS, JWT topic và HTTPS qua proxy.

> [!WARNING]
> Không đặt bearer token dài hạn vào query string vì URL có thể xuất hiện trong log/history. `EventSource` có giới hạn header tùy browser; dùng cơ chế cookie/JWT của hub và test reconnect, origin khác nhau, topic authorization.

Laravel Echo có connector Mercure dùng API `EventSource` của browser, không cần client transport library khác. Connector hỗ trợ public/private/presence/encrypted channels và whispers. Hub URL mặc định là `/.well-known/mercure` trên origin hiện tại; với Vite có thể cấu hình `VITE_MERCURE_HUB_URL` nếu hub khác origin/path.

## Khi dùng

Dùng khi mô hình một chiều server → browser và hạ tầng đã có Mercure hub. Cấu hình `MERCURE_URL` cho server publish, `MERCURE_PUBLIC_URL`/Vite host cho browser; kiểm tra CORS, JWT topic và HTTPS qua proxy.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast(...)->toOthers()](./catalog-03-queues-events-broadcasting-and-realtime-broadcast-toothers)
- [ShouldBroadcast](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcast)
- [ShouldBroadcastNow](./catalog-03-queues-events-broadcasting-and-realtime-shouldbroadcastnow)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/03-queues-events/broadcasting-and-realtime.md`.
- Bài nguồn: **Broadcasting và cập nhật realtime**; context: **Client: xử lý sự kiện như một tín hiệu / Mercure connector trong Laravel Echo**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
