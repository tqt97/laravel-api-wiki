---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery
title: Folio page discovery
summary: "Tra cứu Folio page discovery: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, folio-page-discovery]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload]
updated: 2026-12-02
---
# Folio page discovery

## Bản chất

`Folio page discovery` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Execution model / Folio route lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// resources/views/pages/orders/[Order].blade.php

<?php

use function Laravel\Folio\{middleware};

middleware('auth:web');
?>

<h1>{{ $order->id }}</h1>
// Output: file được map thành route có model binding; request vẫn cần policy kiểm tra order.
```

**Bản chất.** Folio biến cấu trúc file trong pages directory thành route và có thể hydrate route parameter/model binding. Tên file là convention routing, không phải quyền truy cập.

**Khi dùng.** Dùng cho page route có mapping rõ, giữ route inventory và middleware explicit. Với tenant/resource nhạy cảm, gọi Policy trong page/controller trước khi render.

> [!WARNING]
> Khi kiểm tra, truy cập trực tiếp URL với model ID của tenant khác phải bị chặn bởi policy; việc file nằm dưới `pages/orders` không được xem là ownership proof.

## Khi dùng

Dùng cho page route có mapping rõ, giữ route inventory và middleware explicit. Với tenant/resource nhạy cảm, gọi Policy trong page/controller trước khi render.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Folio middleware()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware)
- [Inertia::render()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render)
- [Inertia partial reload](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md`.
- Bài nguồn: **Folio, Inertia và Livewire lifecycle**; context: **Execution model / Folio route lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
