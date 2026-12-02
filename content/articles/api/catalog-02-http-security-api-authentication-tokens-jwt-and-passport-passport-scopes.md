---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes
title: Passport scopes
summary: "Tra cứu Passport scopes: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, passport-scopes]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature]
updated: 2026-12-02
---
# Passport scopes

## Bản chất

`Passport scopes` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Expiry, thu hồi, danh sách thiết bị / Passport và OAuth2**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Laravel\Passport\Http\Middleware\CheckToken;
use Laravel\Passport\Http\Middleware\CheckTokenForAnyScope;

Route::get('/orders', OrderIndexController::class)
    ->middleware(['auth:api', CheckToken::using('orders:read')]);

Route::post('/exports', CreateExportController::class)
    ->middleware([
        'auth:api',
        CheckTokenForAnyScope::using('exports:create', 'reports:create'),
    ]);

// Client-credentials flow: client/service là principal, không phải user.
Route::get('/service/metrics', ServiceMetricsController::class)
    ->middleware(\Laravel\Passport\Http\Middleware\EnsureClientIsResourceOwner::using('metrics:read'));
// Output: /orders cần mọi scope đã khai báo; /exports chỉ cần một trong hai scope.
```

**Bản chất.** OAuth grant quyết định cách client nhận token và scope giới hạn capability được consent/cấp; `CheckToken`/`CheckTokenForAnyScope` chỉ kiểm tra scope của access token, không chạy Policy trên từng resource.

**Khi dùng.** Dùng Authorization Code + PKCE cho public client, Client Credentials cho machine-to-machine và scope hẹp theo resource/action. Nhận diện client principal riêng trong client-credentials; không suy ra user hoặc ownership từ token scope.

> [!WARNING]
> Không cấp wildcard scope hoặc retry grant tùy ý. Test thiếu từng scope, any/all semantics, redirect URI/PKCE và revoke access/refresh token; scope pass vẫn phải qua domain authorization.

`auth:api` ở ví dụ là guard được cấu hình cho Passport trong ứng dụng; nếu guard name khác, dùng tên đó. Với client-credentials flow, dùng middleware `Laravel\Passport\Http\Middleware\EnsureClientIsResourceOwner` theo tài liệu Passport thay `auth:api` vì principal là client, không phải user. Access token và refresh token có lifecycle riêng. Chọn TTL ngắn theo UX/threat model bằng `Passport::tokensExpireIn()`, `refreshTokensExpireIn()` và `personalAccessTokensExpireIn()`; revoke access token **và** refresh token liên quan khi logout/compromise. `passport:purge` dọn revoked/expired records, không thay revoke. Không dựa vào `expires_at` hiển thị như cơ chế invalidate riêng: Passport ghi expiry trong token; muốn vô hiệu hóa sớm thì revoke.

## Khi dùng

Dùng Authorization Code + PKCE cho public client, Client Credentials cho machine-to-machine và scope hẹp theo resource/action. Nhận diện client principal riêng trong client-credentials; không suy ra user hoặc ownership từ token scope.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [createToken()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken)
- [tokenCan()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan)
- [JWT signature](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md`.
- Bài nguồn: **API authentication, token, JWT, Sanctum và Passport**; context: **Expiry, thu hồi, danh sách thiết bị / Passport và OAuth2**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
