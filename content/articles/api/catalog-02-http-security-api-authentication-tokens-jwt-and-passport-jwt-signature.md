---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature
title: JWT signature
summary: "Tra cứu JWT signature: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, jwt-signature]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes]
updated: 2026-12-02
---
# JWT signature

## Bản chất

`JWT signature` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Passport và OAuth2 / JWT: định dạng claims, không phải giải pháp auth hoàn chỉnh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// Ví dụ contract của một JOSE verifier; không tự viết parser/chữ ký.
$claims = $jwtVerifier->verify(
    token: $accessToken,
    issuer: 'https://issuer.example.test',
    audience: 'orders-api',
    algorithms: ['RS256'],
);
// Output: chỉ nhận claims sau khi signature, issuer, audience và thời hạn đều hợp lệ.
```

**Bản chất.** JWT signed (JWS) bảo vệ integrity/authenticity của claims, không mã hóa payload; verifier phải chọn key/algorithm tin cậy rồi mới dùng `sub`, `scope`, `exp` hoặc `jti`. Decode Base64URL chỉ là đọc dữ liệu, không phải verification.

**Khi dùng.** Dùng JWT offline khi resource server chấp nhận trade-off revoke không tức thời và có JWKS/key rotation vận hành được. Allowlist algorithm/key use, kiểm tra `iss`/`aud`/`exp`/`nbf`, tách access token khỏi ID/reset token và không đặt secret/PII dư thừa trong claims.

> [!WARNING]
> Không tin `alg`, `kid`, `jku` hoặc `sub` trước khi verify; không fetch `jku` tùy ý. Test key rollover, wrong audience, expired/not-before, algorithm downgrade, token type confusion và revoke/denylist policy.

JWT có thể ký (JWS) hoặc mã hóa (JWE); JWT signed thông thường chỉ đảm bảo integrity/authenticity, payload vẫn có thể đọc được. Không đặt password, API key, PII không cần thiết hoặc secret vào payload. Base64URL decode không phải verify chữ ký. Không tin `alg`, `kid`, `jku` hoặc claims trước khi validate bằng thư viện JOSE/JWT được duy trì.

## Khi dùng

Dùng JWT offline khi resource server chấp nhận trade-off revoke không tức thời và có JWKS/key rotation vận hành được. Allowlist algorithm/key use, kiểm tra `iss`/`aud`/`exp`/`nbf`, tách access token khỏi ID/reset token và không đặt secret/PII dư thừa trong claims.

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
