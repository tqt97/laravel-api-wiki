---
id: catalog-06-first-party-packages-reverb-websocket-operations-reverb-start
title: reverb:start
summary: "Tra cứu reverb:start: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, reverb-start]
related: [catalog-06-first-party-packages-reverb-websocket-operations-broadcast, catalog-06-first-party-packages-reverb-websocket-operations-privatechannel, catalog-06-first-party-packages-reverb-websocket-operations-toothers]
updated: 2026-12-02
---
# reverb:start

## Bản chất

`reverb:start` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan reverb:start --host=0.0.0.0 --port=8080
# Output: WebSocket server bind trên host/port nội bộ; process manager chịu restart/health lifecycle.
```

**Bản chất.** `reverb:start` chạy long-lived WebSocket server và giữ connection state trong process. Nó khác `broadcast()` là server runtime, không phải publish operation.

**Khi dùng.** Dùng dưới Supervisor/container process manager với TLS termination, readiness và graceful shutdown rõ. Không chạy foreground không giám sát trong production.

> [!WARNING]
> Khi kiểm tra, public `REVERB_HOST` không bị nhầm với bind `REVERB_SERVER_HOST`; worker restart/drain phải có reconnect policy cho client.

## Khi dùng

Dùng dưới Supervisor/container process manager với TLS termination, readiness và graceful shutdown rõ. Không chạy foreground không giám sát trong production.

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
