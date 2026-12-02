---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie
title: Sanctum SPA cookie
summary: "Tra cứu Sanctum SPA cookie: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, sanctum-spa-cookie]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# Sanctum SPA cookie

## Bản chất

`Sanctum SPA cookie` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Route::middleware('auth:sanctum')->get('/api/me', function (Request $request) {
    return ['id' => $request->user()->getKey()];
});
// Output: browser first-party dùng session cookie đã được Sanctum stateful guard resolve; token không nằm trong JavaScript.
```

**Bản chất.** Sanctum SPA authentication dùng cookie/session cho first-party browser và áp dụng CSRF/stateful-domain rules phù hợp. Nó không phải OAuth delegated consent flow.

**Khi dùng.** Dùng khi SPA và API thuộc cùng trust boundary. Cấu hình stateful domains, session cookie, CORS và CSRF đồng bộ; không gọi đây là bearer-token architecture chỉ vì route dùng `auth:sanctum`.

> [!WARNING]
> Khi kiểm tra, request thiếu CSRF hoặc từ origin ngoài stateful allowlist phải bị từ chối; logout/session rotation phải làm credential cookie cũ không còn authenticate được.

## Khi dùng

Dùng khi SPA và API thuộc cùng trust boundary. Cấu hình stateful domains, session cookie, CORS và CSRF đồng bộ; không gọi đây là bearer-token architecture chỉ vì route dùng `auth:sanctum`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::user()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user)
- [Auth::guard()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard)
- [auth](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Tách authentication và authorization / Auth APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
