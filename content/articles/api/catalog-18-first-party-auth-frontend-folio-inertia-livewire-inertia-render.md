---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render
title: Inertia::render()
summary: "Tra cứu Inertia::render(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, inertia-render]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload]
updated: 2026-12-02
---
# Inertia::render()

## Bản chất

`Inertia::render()` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Folio route lifecycle / Inertia page lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Inertia::render('Orders/Show', [
    'order' => OrderResource::make($order->load('items')),
    'canCancel' => request()->user()->can('cancel', $order),
]);
// Output: client nhận page component + props; props phải là allowlist đã authorize.
```

**Bản chất.** `Inertia::render()` giữ server-side route/controller nhưng gửi component name và serialized props cho frontend adapter. Props có thể nằm trong history/cache và không được coi là secret.

**Khi dùng.** Eager load relation ở query layer, dùng Resource/DTO, tính capability từ Policy và giữ prop shape ổn định. Không truyền raw model hoặc query builder vào props.

> [!WARNING]
> Kiểm tra response đầu tiên, partial reload và browser history; secret hoặc record ngoài scope không được xuất hiện ở bất kỳ serialized props nào.

## Khi dùng

Eager load relation ở query layer, dùng Resource/DTO, tính capability từ Policy và giữ prop shape ổn định. Không truyền raw model hoặc query builder vào props.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Folio page discovery](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery)
- [Folio middleware()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware)
- [Inertia partial reload](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md`.
- Bài nguồn: **Folio, Inertia và Livewire lifecycle**; context: **Folio route lifecycle / Inertia page lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
