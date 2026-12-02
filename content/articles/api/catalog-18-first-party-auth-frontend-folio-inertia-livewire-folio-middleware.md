---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware
title: Folio middleware()
summary: "Tra cứu Folio middleware(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, folio-middleware]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload]
updated: 2026-12-02
---
# Folio middleware()

## Bản chất

`Folio middleware()` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Execution model / Folio route lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use function Laravel\Folio\{middleware};

middleware(['auth:web', 'verified']);
// Output: page yêu cầu session authenticated và email verified trước khi render.
```

**Bản chất.** `middleware()` gắn middleware vào Folio page route. Nó bảo vệ request-level precondition nhưng không biết user có quyền xem model cụ thể hay không.

**Khi dùng.** Dùng cho auth, verified, rate limit hoặc middleware chung. Policy/resource authorization vẫn đặt cạnh code đọc/mutate model để tránh route path bị coi là ownership proof.

> [!NOTE]
> Middleware test chỉ chứng minh request precondition. Cần test riêng authenticated-but-forbidden để chứng minh policy trên resource vẫn chạy sau middleware.

## Khi dùng

Dùng cho auth, verified, rate limit hoặc middleware chung. Policy/resource authorization vẫn đặt cạnh code đọc/mutate model để tránh route path bị coi là ownership proof.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Folio page discovery](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery)
- [Inertia::render()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render)
- [Inertia partial reload](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-partial-reload)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md`.
- Bài nguồn: **Folio, Inertia và Livewire lifecycle**; context: **Execution model / Folio route lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
