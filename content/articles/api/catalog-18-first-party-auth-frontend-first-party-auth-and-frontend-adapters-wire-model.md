---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-wire-model
title: wire:model
summary: "Tra cứu wire:model: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, wire-model]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# wire:model

## Bản chất

`wire:model` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Auth APIs / Frontend adapter boundaries**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```blade
<input wire:model.live="form.email" type="email">
// Output: giá trị input được đồng bộ theo lifecycle Livewire; client có thể gửi giá trị tùy ý.
```

**Bản chất.** `wire:model` bind UI field với component state; modifier như `.live`, `.blur` hoặc `.defer` thay đổi thời điểm round-trip, không thay đổi trust boundary.

**Khi dùng.** Chọn modifier theo UX và request budget. Server vẫn phải validate kiểu/format/authorization ở action; không dùng disabled input để ngăn user gửi giá trị khác.

> [!IMPORTANT]
> Public component property là input untrusted. Test gửi trực tiếp giá trị ngoài UI, đổi tenant/resource ID và bỏ qua disabled field; server phải vẫn reject hoặc scope đúng.

## Khi dùng

Chọn modifier theo UX và request budget. Server vẫn phải validate kiểu/format/authorization ở action; không dùng disabled input để ngăn user gửi giá trị khác.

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
