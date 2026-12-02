---
id: catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-request-user-tokencan
title: $request->user()->tokenCan()
summary: "Tra cứu $request->user()->tokenCan(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, request-user-tokencan]
related: [catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for, catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker]
updated: 2026-12-02
---
# $request->user()->tokenCan()

## Bản chất

`$request->user()->tokenCan()` là API được tách riêng từ bài **Fortify và Passport lifecycle**. Context nguồn: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
abort_unless(
    $request->user()?->tokenCan('orders:read'),
    403,
    'Missing scope',
);

$this->authorize('viewAny', Order::class);
// Output: scope cho phép capability; Policy vẫn quyết định actor có quyền trên domain resource.
```

**Bản chất.** `tokenCan()` kiểm tra delegated scope của access token. Scope thường là coarse-grained capability, không encode ownership hoặc row-level tenant rule.

**Khi dùng.** Kiểm tra scope trước khi vào capability, sau đó chạy Policy/Gate và tenant scope. Giữ scope names versioned, documented và không dùng scope như role string tùy tiện.

> [!WARNING]
> Có scope `orders:read` không đồng nghĩa được đọc mọi order. Test cùng scope với resource khác tenant và resource không thuộc actor để chứng minh row-level authorization vẫn hoạt động.

## Khi dùng

Kiểm tra scope trước khi vào capability, sau đó chạy Policy/Gate và tenant scope. Giữ scope names versioned, documented và không dùng scope như role string tùy tiện.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Fortify::authenticateUsing()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-fortify-authenticateusing)
- [RateLimiter::for()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-ratelimiter-for)
- [Password::broker()](./catalog-18-first-party-auth-frontend-fortify-and-passport-lifecycle-password-broker)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/fortify-and-passport-lifecycle.md`.
- Bài nguồn: **Fortify và Passport lifecycle**; context: **Fortify authentication lifecycle / Passport OAuth2 lifecycle**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
