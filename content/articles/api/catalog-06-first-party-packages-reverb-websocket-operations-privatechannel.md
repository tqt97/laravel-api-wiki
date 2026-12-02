---
id: catalog-06-first-party-packages-reverb-websocket-operations-privatechannel
title: PrivateChannel
summary: "Tra cứu PrivateChannel: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, privatechannel]
related: [catalog-06-first-party-packages-reverb-websocket-operations-broadcast, catalog-06-first-party-packages-reverb-websocket-operations-toothers, catalog-06-first-party-packages-reverb-websocket-operations-reverb-start]
updated: 2026-12-02
---
# PrivateChannel

## Bản chất

`PrivateChannel` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
new PrivateChannel('orders.'.$order->id);
// Output: channel name được tạo cho resource; quyền subscribe vẫn do authorization callback/server quyết định.
```

**Bản chất.** Private/presence channel cần authorize actor-resource ở server, không tin channel name từ client.

**Khi dùng.** Dùng cho channel cần server authorize actor với resource/tenant. Presence chỉ trả metadata tối thiểu cần cho UX.

> [!WARNING]
> Khi kiểm tra, user không thuộc resource nhận 403 và không subscribe được; allowed origin không thay channel authorization.

## Khi dùng

Dùng cho channel cần server authorize actor với resource/tenant. Presence chỉ trả metadata tối thiểu cần cho UX.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast](./catalog-06-first-party-packages-reverb-websocket-operations-broadcast)
- [toOthers](./catalog-06-first-party-packages-reverb-websocket-operations-toothers)
- [reverb:start](./catalog-06-first-party-packages-reverb-websocket-operations-reverb-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/reverb-websocket-operations.md`.
- Bài nguồn: **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
