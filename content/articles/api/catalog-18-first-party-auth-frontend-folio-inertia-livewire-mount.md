---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-mount
title: mount()
summary: "Tra cứu mount(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, mount]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render]
updated: 2026-12-02
---
# mount()

## Bản chất

`mount()` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Inertia page lifecycle / Livewire round-trip lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function mount(Order $order): void
{
    $this->authorize('view', $order);
    $this->orderId = $order->getKey();
}
// Output: component khởi tạo state tối thiểu sau khi kiểm tra quyền; không giữ raw model lớn trong public state.
```

**Bản chất.** `mount()` chạy khi component được khởi tạo và nhận route/initial parameters. Public properties sau đó được serialize/hydrate qua request, nên không phải trusted server memory.

**Khi dùng.** Lưu scalar ID/filter đã validate thay vì serialize toàn bộ model. Mỗi action phải load lại model canonical và kiểm tra Policy vì quyền hoặc trạng thái có thể đổi sau lần mount.

> [!IMPORTANT]
> Nếu hydrate lại component sau khi quyền bị revoke, action tiếp theo vẫn phải fail. `mount()` thành công không cấp một authorization lease vĩnh viễn.

## Khi dùng

Lưu scalar ID/filter đã validate thay vì serialize toàn bộ model. Mỗi action phải load lại model canonical và kiểm tra Policy vì quyền hoặc trạng thái có thể đổi sau lần mount.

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
