---
id: catalog-18-first-party-auth-frontend-folio-inertia-livewire-wire-model
title: wire:model
summary: "Tra cứu wire:model: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/folio-inertia-livewire.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, wire-model]
related: [catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-page-discovery, catalog-18-first-party-auth-frontend-folio-inertia-livewire-folio-middleware, catalog-18-first-party-auth-frontend-folio-inertia-livewire-inertia-render]
updated: 2026-12-02
---
# wire:model

## Bản chất

`wire:model` là API được tách riêng từ bài **Folio, Inertia và Livewire lifecycle**. Context nguồn: **Inertia page lifecycle / Livewire round-trip lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
<input wire:model.blur="form.email" type="email">
// Output: component nhận giá trị khi field blur; user vẫn có thể gửi format/giá trị tùy ý.
```

**Bản chất.** `wire:model` đồng bộ field với component property theo modifier. `.blur`, `.live`, `.defer` ảnh hưởng số lần round-trip và UX, không biến input thành trusted data.

**Khi dùng.** Chọn modifier theo latency/validation UX và cap payload. Không đặt secret vào public property; dùng server-side session/temporary storage khi dữ liệu nhạy cảm.

> [!WARNING]
> Modifier chỉ thay đổi thời điểm gửi request, không thay đổi trust boundary. Test input được sửa trực tiếp trong payload phải vẫn đi qua validation/authorization.

## Khi dùng

Chọn modifier theo latency/validation UX và cap payload. Không đặt secret vào public property; dùng server-side session/temporary storage khi dữ liệu nhạy cảm.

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
