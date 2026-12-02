---
id: catalog-06-first-party-packages-reverb-websocket-operations-reverb-server-host
title: REVERB_SERVER_HOST
summary: "Tra cứu REVERB_SERVER_HOST: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, reverb-server-host]
related: [catalog-06-first-party-packages-reverb-websocket-operations-broadcast, catalog-06-first-party-packages-reverb-websocket-operations-privatechannel, catalog-06-first-party-packages-reverb-websocket-operations-toothers]
updated: 2026-12-02
---
# REVERB_SERVER_HOST

## Bản chất

`REVERB_SERVER_HOST` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```env
REVERB_SERVER_HOST=0.0.0.0
REVERB_SERVER_PORT=8080
REVERB_HOST=ws.example.com
REVERB_PORT=443
# Output: server bind nội bộ tách khỏi endpoint public mà backend/client dùng để kết nối.
```

**Bản chất.** `REVERB_SERVER_*` xác định socket bind của Reverb; `REVERB_*` xác định endpoint public/backend broadcast. Nhầm hai cặp gây connect, publish hoặc TLS proxy lỗi.

**Khi dùng.** Dùng giá trị public qua TLS/reverse proxy và bind private trong container/network. Client build-time config phải trỏ public endpoint, không trỏ port nội bộ.

> [!NOTE]
> Khi kiểm tra, backend publish được tới server và browser handshake được qua public origin; không expose app secret trong Vite bundle.

## Khi dùng

Dùng giá trị public qua TLS/reverse proxy và bind private trong container/network. Client build-time config phải trỏ public endpoint, không trỏ port nội bộ.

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
