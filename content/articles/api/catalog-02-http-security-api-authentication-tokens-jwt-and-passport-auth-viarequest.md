---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-auth-viarequest
title: Auth::viaRequest()
summary: "Tra cứu Auth::viaRequest(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, auth-viarequest]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes]
updated: 2026-12-02
---
# Auth::viaRequest()

## Bản chất

`Auth::viaRequest()` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Passport và OAuth2 / JWT: định dạng claims, không phải giải pháp auth hoàn chỉnh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// AppProvidersAuthServiceProvider::boot()
Auth::viaRequest('internal-token', function (Request $request) {
    $token = $request->bearerToken();

    if (! is_string($token) || $token === '') {
        return null;
    }

    return User::query()
        ->where('internal_token_hash', hash('sha256', $token))
        ->where('active', true)
        ->first();
});

// routes/api.php: middleware('auth:internal-token')
// Output: callback trả User|null; null dẫn tới challenge/unauthenticated.
```

**Bản chất.** `viaRequest()` đăng ký một request-based guard callback. Callback tự đọc credential và trả authenticated user hoặc `null`; Laravel không tự cấp revocation, expiry, hashing hay JWT signature verification cho callback này.

**Khi dùng.** Chỉ dùng khi protocol nội bộ nhỏ và policy credential đã được thiết kế rõ. Với bearer token, hash token trong storage, dùng constant-time verification/expiry/revoke và vẫn chạy Policy trên resource; không đặt raw token trong log.

> [!NOTE]
> Với callback này, `null` có thể là credential thiếu, token hết hạn, token bị revoke hoặc user inactive; hãy map chúng về cùng public challenge nhưng ghi metric nguyên nhân ở phía server. Test hash lookup, expiry/revoke, timing và tenant/principal mapping riêng.

## Khi dùng

Chỉ dùng khi protocol nội bộ nhỏ và policy credential đã được thiết kế rõ. Với bearer token, hash token trong storage, dùng constant-time verification/expiry/revoke và vẫn chạy Policy trên resource; không đặt raw token trong log.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
