---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-token
title: Sanctum token
summary: "Tra cứu Sanctum token: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, sanctum-token]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth]
updated: 2026-12-02
---
# Sanctum token

## Bản chất

`Sanctum token` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$token = $user->createToken('mobile', ['orders:read'])
    ->plainTextToken;

// Output: plain-text token chỉ xuất hiện một lần ở thời điểm cấp; ability là coarse-grained capability.
```

**Bản chất.** Sanctum personal access token là credential cho client không dùng được session cookie. Token ability giới hạn capability nhưng không thay Policy, tenant scope hay ownership.

**Khi dùng.** Cấp token tối thiểu, có tên/audit/revoke/expiry policy và lưu an toàn ở client. Không nhúng token vào URL, log hoặc frontend bundle.

> [!IMPORTANT]
> Khi kiểm tra, token bị revoke phải fail ở middleware trước controller; token có `orders:read` nhưng truy cập order khác tenant vẫn phải bị Policy từ chối.

## Khi dùng

Cấp token tối thiểu, có tên/audit/revoke/expiry policy và lưu an toàn ở client. Không nhúng token vào URL, log hoặc frontend bundle.

## Khi không dùng

``` **Bản chất.** Sanctum personal access token là credential cho client không dùng được session cookie.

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
