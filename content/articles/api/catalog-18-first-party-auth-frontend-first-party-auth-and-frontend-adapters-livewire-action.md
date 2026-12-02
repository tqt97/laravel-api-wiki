---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-livewire-action
title: Livewire action
summary: "Tra cứu Livewire action: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, livewire-action]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# Livewire action

## Bản chất

`Livewire action` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Auth APIs / Frontend adapter boundaries**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function archive(Order $order): void
{
    $this->authorize('delete', $order);

    $this->validate();
    $order->archive();
    $this->dispatch('order-archived', id: $order->getKey());
}
// Output: mỗi round-trip validate/authorize/mutate lại ở server; event chỉ thông báo UI state.
```

**Bản chất.** Livewire action là server method được gọi qua round-trip. Component properties và DOM state có thể stale hoặc bị client sửa; chúng không phải trusted input.

**Khi dùng.** Resolve model từ route binding hoặc ID trong request, kiểm tra tenant/Policy, validate payload và transaction domain mutation. Event UI không thay thế persisted state hoặc audit log.

> [!WARNING]
> Double-submit và request replay phải cho cùng một state transition hợp lệ, không tạo hai charge/email/fulfillment. `disabled` trên button chỉ là UX, không phải idempotency.

## Khi dùng

Resolve model từ route binding hoặc ID trong request, kiểm tra tenant/Policy, validate payload và transaction domain mutation. Event UI không thay thế persisted state hoặc audit log.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::user()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user)
- [Auth::guard()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard)
- [auth](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Auth APIs / Frontend adapter boundaries**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
