---
id: catalog-06-first-party-packages-reverb-websocket-operations-reverb-scaling-enabled
title: REVERB_SCALING_ENABLED
summary: "Tra cứu REVERB_SCALING_ENABLED: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, reverb-scaling-enabled]
related: [catalog-06-first-party-packages-reverb-websocket-operations-broadcast, catalog-06-first-party-packages-reverb-websocket-operations-privatechannel, catalog-06-first-party-packages-reverb-websocket-operations-toothers]
updated: 2026-12-02
---
# REVERB_SCALING_ENABLED

## Bản chất

`REVERB_SCALING_ENABLED` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```env
REVERB_SCALING_ENABLED=true
REVERB_SCALING_CHANNEL=private-reverb
# Output: các Reverb node chia sẻ event fan-out qua Redis; connection state vẫn nằm ở node đang giữ socket.
```

**Bản chất.** Horizontal scaling dùng shared pub/sub để node nhận broadcast có thể phát tới connection đang nằm ở node khác. Redis pub/sub không phải message history hoặc client replay store.

**Khi dùng.** Dùng khi nhiều node cần fan-out đồng nhất, kèm load balancer sticky/draining và capacity budget. Theo dõi Redis latency, channel fan-out và connection count.

> [!WARNING]
> Khi kiểm tra, event tới đúng node/socket trong topology nhiều node nhưng disconnect vẫn mất event nếu không có replay layer; Redis outage không được che bằng cách silently drop broadcast quan trọng.

## Khi dùng

Dùng khi nhiều node cần fan-out đồng nhất, kèm load balancer sticky/draining và capacity budget. Theo dõi Redis latency, channel fan-out và connection count.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast](./catalog-06-first-party-packages-reverb-websocket-operations-broadcast)
- [PrivateChannel](./catalog-06-first-party-packages-reverb-websocket-operations-privatechannel)
- [toOthers](./catalog-06-first-party-packages-reverb-websocket-operations-toothers)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/reverb-websocket-operations.md`.
- Bài nguồn: **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
