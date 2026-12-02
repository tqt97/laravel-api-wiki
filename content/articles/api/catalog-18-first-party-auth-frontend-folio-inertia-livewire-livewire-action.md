---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-livewire-action
title: Livewire action
summary: "Tra cứu Livewire action: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, livewire-action]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render]
updated: 2026-12-02
---
# Livewire action

## Bản chất

`Livewire action` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Inertia page lifecycle / Livewire round-trip lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function archive(): void
{
    $data = $this->validate([
        'reason' => ['required', 'string', 'max:500'],
    ]);

    $order = Order::query()->findOrFail($this->orderId);
    $this->authorize('delete', $order);
    $order->archive($data['reason']);
}
// Output: state được validate, model canonical được resolve lại và mutation chịu Policy.
```

**Bản chất.** Action là endpoint server ẩn sau UI event. Nó có request lifecycle, serialization và concurrency giống endpoint khác; hidden button không phải access control.

**Khi dùng.** Validate input, resolve tenant/resource, authorize, transaction mutation và audit trong action/service. Với double-click hoặc nhiều tab, thêm idempotency/state transition để tránh lặp side effect.

> [!WARNING]
> Khi kiểm tra, gọi action hai lần trên cùng state phải trả kết quả idempotent hoặc lỗi domain rõ; không được tạo hai side effect chỉ vì hai round-trip hợp lệ.

## Khi dùng

Validate input, resolve tenant/resource, authorize, transaction mutation và audit trong action/service. Với double-click hoặc nhiều tab, thêm idempotency/state transition để tránh lặp side effect.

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
