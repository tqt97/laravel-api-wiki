---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-dispatch
title: dispatch()
summary: "Tra cứu dispatch(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, dispatch]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render]
updated: 2026-12-02
---
# dispatch()

## Bản chất

`dispatch()` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Inertia page lifecycle / Livewire round-trip lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$this->dispatch('order-archived', orderId: $order->getKey());
// Output: browser/component listener nhận event để cập nhật UI; database state phải được commit trước đó.
```

**Bản chất.** `dispatch()` gửi event qua Livewire lifecycle để component/browser phản ứng. Nó không phải durable domain event và không thay thế transaction/outbox/audit.

**Khi dùng.** Phát event sau khi mutation thành công, truyền dữ liệu tối thiểu và không gửi secret. Nếu event kích hoạt business side effect, dùng domain event/queue với persistence và retry semantics riêng.

> [!IMPORTANT]
> Listener UI có thể không nhận event hoặc nhận lại event sau reconnect. State chính phải đọc được từ database; event chỉ là notification/invalidation hint.

## Khi dùng

Phát event sau khi mutation thành công, truyền dữ liệu tối thiểu và không gửi secret. Nếu event kích hoạt business side effect, dùng domain event/queue với persistence và retry semantics riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Folio page discovery](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery)
- [Folio middleware()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware)
- [Inertia::render()](./catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md`.
- Bài nguồn: **Folio, Inertia và Livewire lifecycle**; context: **Inertia page lifecycle / Livewire round-trip lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
