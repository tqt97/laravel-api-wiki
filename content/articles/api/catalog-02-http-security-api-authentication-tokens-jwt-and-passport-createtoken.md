---
id: catalog-02-http-security-api-authentication-tokens-jwt-and-passport-createtoken
title: createToken()
summary: "Tra cứu createToken(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, createtoken]
related: [catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes, catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature]
updated: 2026-12-02
---
# createToken()

## Bản chất

`createToken()` là API được tách riêng từ bài **API authentication, token, JWT, Sanctum và Passport**. Context nguồn: **Chọn cơ chế theo client / Sanctum personal access token**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// App\Models\User
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
}

// Sau khi đã authenticate, authorize và validate việc cấp credential:
$issued = $user->createToken(
    name: 'mobile-ios',
    abilities: ['orders:read', 'profile:update'],
    expiresAt: now()->addDays(30),
);

return response()->json([
    'token_type' => 'Bearer',
    'access_token' => $issued->plainTextToken, // chỉ trả đúng một lần qua TLS
]);
// Output: token plaintext chỉ xuất hiện một lần; database chỉ giữ token hash.
```

**Bản chất.** Sanctum hỗ trợ hai flow khác nhau: SPA first-party dùng session cookie (không phát token) và personal access token cho mobile/third-party. Với token, model dùng `HasApiTokens`; `createToken()` trả plain text token một lần, trong khi database lưu SHA-256 hash.

**Khi dùng.** Dùng cho token opaque của mobile/CLI hoặc integration đơn giản khi revoke cần hiệu lực bằng một lần xóa record. Tạo token sau khi actor đã được authorize, đặt ability tối thiểu, và nếu cấp token cùng thay đổi nghiệp vụ thì giữ issuance trong transaction có boundary rõ.

> [!NOTE]
> Treat plaintext token như password: assert response chỉ trả nó ở lần tạo, không trả lại từ endpoint list/show, và redact ở log/trace. Test token hết hạn, bị revoke và token đúng ability nhưng sai owner; đây là ba decision khác nhau.

Khóa API bằng guard và ability middleware. Đăng ký alias theo ứng dụng Laravel 11+ skeleton:

```php
// bootstrap/app.php
use Laravel\Sanctum\Http\Middleware\CheckAbilities;
use Laravel\Sanctum\Http\Middleware\CheckForAnyAbility;

->withMiddleware(function (Middleware $middleware): void {
    $middleware->alias([
        'abilities' => CheckAbilities::class, // cần tất cả abilities
        'ability' => CheckForAnyAbility::class, // cần ít nhất một
    ]);
})

// routes/api.php
Route::get('/orders', [OrderController::class, 'index'])
    ->middleware(['auth:sanctum', 'abilities:orders:read']);
// Output: request thiếu token hoặc thiếu `orders:read` bị chặn; request có ability hợp lệ mới tới controller.
```

## Khi dùng

Dùng cho token opaque của mobile/CLI hoặc integration đơn giản khi revoke cần hiệu lực bằng một lần xóa record. Tạo token sau khi actor đã được authorize, đặt ability tối thiểu, và nếu cấp token cùng thay đổi nghiệp vụ thì giữ issuance trong transaction có boundary rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [tokenCan()](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-tokencan)
- [Passport scopes](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-passport-scopes)
- [JWT signature](./catalog-02-http-security-api-authentication-tokens-jwt-and-passport-jwt-signature)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/api-authentication-tokens-jwt-and-passport.md`.
- Bài nguồn: **API authentication, token, JWT, Sanctum và Passport**; context: **Chọn cơ chế theo client / Sanctum personal access token**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
