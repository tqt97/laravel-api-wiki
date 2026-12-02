---
id: catalog-06-first-party-packages-reverb-websocket-operations-toothers
title: toOthers
summary: "Tra cứu toOthers: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/reverb-websocket-operations.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, toothers]
related: [catalog-06-first-party-packages-reverb-websocket-operations-broadcast, catalog-06-first-party-packages-reverb-websocket-operations-privatechannel, catalog-06-first-party-packages-reverb-websocket-operations-reverb-start]
updated: 2026-12-02
---
# toOthers

## Bản chất

`toOthers` là API được tách riêng từ bài **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**. Context nguồn: **Mục lục / Bảng tổng quan API**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
broadcast(new OrderUpdated($order))->toOthers();
// Output: socket ID hiện tại bị loại khỏi fan-out; socket khác vẫn nhận event nếu broadcast delivery thành công.
```

**Bản chất.** Loại socket hiện tại khỏi broadcast; không phải dedupe hoặc delivery guarantee cho client khác.

**Khi dùng.** Dùng khi client gửi mutation không cần nhận lại chính event vừa phát. Giữ socket ID đúng request và không dùng API này để chống duplicate.

> [!NOTE]
> Khi kiểm tra, socket hiện tại bị loại khỏi fan-out còn socket khác vẫn có thể nhận; reconnect/retry vẫn có thể tạo event lặp.

## Khi dùng

Dùng khi client gửi mutation không cần nhận lại chính event vừa phát. Giữ socket ID đúng request và không dùng API này để chống duplicate.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [broadcast](./catalog-06-first-party-packages-reverb-websocket-operations-broadcast)
- [PrivateChannel](./catalog-06-first-party-packages-reverb-websocket-operations-privatechannel)
- [reverb:start](./catalog-06-first-party-packages-reverb-websocket-operations-reverb-start)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/reverb-websocket-operations.md`.
- Bài nguồn: **Laravel Reverb: WebSocket, bảo mật và vận hành nhiều node**; context: **Mục lục / Bảng tổng quan API**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
