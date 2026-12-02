---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-auth-extend
title: Auth::extend()
summary: "Tra cứu Auth::extend(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, auth-extend]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes]
updated: 2026-12-02
---
# Auth::extend()

## Bản chất

`Auth::extend()` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Passport và OAuth2 / JWT: định dạng claims, không phải giải pháp auth hoàn chỉnh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// AppProvidersAuthServiceProvider::boot()
Auth::extend('signed-service', function ($app, string $name, array $config) {
    return new SignedServiceGuard(
        request: $app['request'],
        provider: Auth::createUserProvider($config['provider'] ?? null),
        keyResolver: $app->make(ServiceKeyResolver::class),
    );
});

// config/auth.php: 'guards' => ['service' => ['driver' => 'signed-service', ...]]
// Output: guard factory tạo driver theo config; middleware auth:service dùng driver đó.
```

**Bản chất.** `extend()` đăng ký một guard driver mới ở auth manager. Closure/factory tạo guard với request, provider và dependency riêng; đây là seam để đóng gói protocol thay vì nhúng kiểm tra token trong controller.

**Khi dùng.** Dùng khi cơ chế xác thực có lifecycle và test contract đủ rõ. Guard phải xử lý credential thiếu/sai, cache key an toàn, logout/expiry và principal resolution; đừng dùng `extend()` chỉ để đổi tên một Sanctum/Passport guard có sẵn.

> [!NOTE]
> `extend()` được đăng ký toàn application và có thể ảnh hưởng mọi route dùng driver đó. Contract test phải bao gồm missing/invalid credential, provider lỗi, expiry/revoke, logout semantics và principal resolution; không chỉ test middleware trả 401.

Validation policy tối thiểu cho resource server:

1. Allowlist thuật toán và ràng buộc mỗi key với đúng thuật toán/key use; từ chối `none`, algorithm downgrade và key type confusion.
2. Verify signature bằng key thuộc issuer tin cậy; không fetch URL `jku` tùy ý từ token (SSRF/key substitution).
3. Kiểm tra `iss`, `aud`, `exp`, `nbf` (và `iat`/`jti` nếu policy yêu cầu), clock skew nhỏ có chủ đích; validate `sub` thuộc namespace/issuer dự kiến.
4. Tách loại token theo `typ`, audience, issuer hoặc key khi access token, ID token, reset token và service token có thể bị nhầm lẫn.
5. Thiết kế rotation/key rollover, cache JWKS an toàn, key compromise response, revocation/denylist hoặc TTL ngắn trước khi bật offline validation.

JWT stateless có thể giảm lookup trung tâm, nhưng logout/revoke thường không có hiệu lực tức thời nếu verifier không hỏi revocation store; đó là trade-off consistency/availability phải chấp nhận rõ. JWT không mặc định “không cần database”, “nhanh hơn” hay “an toàn hơn” opaque token. Passport có token access theo OAuth implementation riêng; đừng giả định có thể parse token Passport bằng một JWT decoder bất kỳ hoặc gọi một JWT library là Passport.

## Khi dùng

Dùng khi cơ chế xác thực có lifecycle và test contract đủ rõ. Guard phải xử lý credential thiếu/sai, cache key an toàn, logout/expiry và principal resolution; đừng dùng `extend()` chỉ để đổi tên một Sanctum/Passport guard có sẵn.

## Khi không dùng

Passport có token access theo OAuth implementation riêng; đừng giả định có thể parse token Passport bằng một JWT decoder bất kỳ hoặc gọi một JWT library là Passport.

## API liên quan

- [createToken()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken)
- [tokenCan()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan)
- [Passport scopes](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md`.
- Bài nguồn: **API authentication, token, JWT, Sanctum và Passport**; context: **Passport và OAuth2 / JWT: định dạng claims, không phải giải pháp auth hoàn chỉnh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
