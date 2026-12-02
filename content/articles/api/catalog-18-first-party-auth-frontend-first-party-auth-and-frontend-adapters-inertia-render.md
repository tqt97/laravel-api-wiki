---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-inertia-render
title: Inertia::render()
summary: "Tra cứu Inertia::render(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, inertia-render]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# Inertia::render()

## Bản chất

`Inertia::render()` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Auth APIs / Frontend adapter boundaries**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Inertia::render('Orders/Index', [
    'orders' => OrderResource::collection(
        $request->user()->orders()->latest('id')->paginate(20)
    ),
    'canCreate' => $request->user()->can('create', Order::class),
]);
// Output: server chọn page component và props; props là public representation của browser.
```

**Bản chất.** `Inertia::render()` tạo page response chứa component name và props cho client adapter. Props không phải server memory; chúng được serialize, cache/history và có thể bị inspect ở browser.

**Khi dùng.** Allowlist field, scope query trước khi render và truyền capability đã được policy tính. Partial reload/lazy prop cần contract riêng để client không giả định prop luôn tồn tại.

> [!IMPORTANT]
> Không truyền model raw, secret, internal permission detail hoặc dữ liệu tenant chưa scope vào Inertia props.

> [!WARNING]
> Khi kiểm tra, inspect response/history payload phải không chứa token, password hash hoặc record ngoài tenant; partial reload không được làm mất capability decision bắt buộc của page.

## Khi dùng

Allowlist field, scope query trước khi render và truyền capability đã được policy tính. Partial reload/lazy prop cần contract riêng để client không giả định prop luôn tồn tại.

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
