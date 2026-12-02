---
id: catalog-06-first-party-packages-reverb-websocket-operations-broadcast
title: broadcast
summary: "Tra cứu broadcast: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, broadcast]
related: [catalog-06-first-party-packages-reverb-websocket-operations-privatechannel, catalog-06-first-party-packages-reverb-websocket-operations-toothers, catalog-06-first-party-packages-reverb-websocket-operations-reverb-start]
updated: 2026-12-02
---
# broadcast

## Bản chất

`broadcast` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
broadcast(new OrderUpdated($order));
// Output: event được đưa vào broadcast pipeline; client nhận hay không còn phụ thuộc queue, channel auth và reconnect.
```

**Bản chất.** Publish event tới channel; authorization, reconnect và replay không tự được bảo đảm.

**Khi dùng.** Dùng để phát event sau khi domain state đã commit và payload đã được allowlist. Với notification quan trọng, lưu state/replay riêng thay vì coi WebSocket là delivery ledger.

> [!WARNING]
> Khi kiểm tra, client không nhận event không đồng nghĩa command thất bại; broadcast cần auth, reconnect và duplicate handling riêng.

## Khi dùng

Dùng để phát event sau khi domain state đã commit và payload đã được allowlist. Với notification quan trọng, lưu state/replay riêng thay vì coi WebSocket là delivery ledger.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PrivateChannel](./catalog-06-first-party-packages-reverb-websocket-operations-privatechannel)
- [toOthers](./catalog-06-first-party-packages-reverb-websocket-operations-toothers)
- [reverb:start](./catalog-06-first-party-packages-reverb-websocket-operations-reverb-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/reverb-websocket-operations.md`.
- Bài nguồn: **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
