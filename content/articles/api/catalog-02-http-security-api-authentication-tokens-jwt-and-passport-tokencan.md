---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan
title: tokenCan()
summary: "Tra cứu tokenCan(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, tokencan]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature]
updated: 2026-12-02
---
# tokenCan()

## Bản chất

`tokenCan()` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Chọn cơ chế theo client / Sanctum personal access token**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
if (! $request->user()->tokenCan('orders:read')) {
    abort(403, 'Token cannot read orders.');
}

Route::get('/orders/{order}', OrderController::class)
    ->middleware(['auth:sanctum', 'abilities:orders:read']);
// Output: request cần đúng token ability; policy vẫn quyết định order cụ thể có thuộc actor/tenant hay không.
```

**Bản chất.** `tokenCan()` và `abilities` kiểm tra capability đã gắn vào Sanctum token; chúng không phải row-level permission. Với first-party SPA session, `tokenCan()` có thể trả `true` để Policy dùng chung, nên không được dùng nó làm bằng chứng duy nhất cho quyền.

**Khi dùng.** Dùng ability để giới hạn phạm vi credential ở route/mutation, sau đó chạy Policy và tenant-scoped query cho resource. Chọn `abilities` khi mọi ability phải có, `ability` khi chỉ cần một ability; giữ danh sách ability ổn định để revoke/audit được.

> [!WARNING]
> Test PAT thiếu ability, SPA cookie, token đúng ability nhưng sai owner/tenant và endpoint collection. Ability pass không được phép biến một token hợp lệ thành quyền đọc mọi row.

Sanctum ability là giới hạn token, **không phải** permission hoàn chỉnh trên từng row. `tokenCan()` luôn trả `true` với first-party SPA session để policy có thể dùng chung; Policy vẫn phải xác minh user, tenant, ownership, trạng thái và action. Với resource list, tenant constraint phải nằm trong query trước khi trả dữ liệu.

## Khi dùng

Dùng ability để giới hạn phạm vi credential ở route/mutation, sau đó chạy Policy và tenant-scoped query cho resource. Chọn `abilities` khi mọi ability phải có, `ability` khi chỉ cần một ability; giữ danh sách ability ổn định để revoke/audit được.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [createToken()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken)
- [Passport scopes](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes)
- [JWT signature](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md`.
- Bài nguồn: **API authentication, token, JWT, Sanctum và Passport**; context: **Chọn cơ chế theo client / Sanctum personal access token**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
