---
id: catalog-06-first-party-packages-precognition-pennant-scout-sanctum-createtoken
title: createToken()
summary: "Tra cứu createToken(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, createtoken]
related: [catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson, catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define]
updated: 2026-12-02
---
# createToken()

## Bản chất

`createToken()` là API được tách riêng từ bài **Precognition, Pennant, Scout và Sanctum**. Context nguồn: **Pennant: feature flag, rollout và giá trị cấu hình / Sanctum: SPA cookie hay personal access token**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$token = $user->createToken('mobile-device', ['orders:read'], now()->addWeek());
$allowed = $request->user()->tokenCan('orders:read');
// Output: token plaintext chỉ có ở lần phát hành; tokenCan kiểm tra ability, không kiểm tra resource ownership.
```

**Bản chất.** `createToken()` phát hành personal access token và lưu hash/metadata; `tokenCan()` kiểm tra ability của credential hiện tại. Ability là coarse scope, còn Policy/Gate quyết định user có quyền trên resource cụ thể.

**Khi dùng.** Dùng PAT cho mobile/third-party client với expiry/revocation rõ. Với first-party SPA, giữ cookie/CSRF flow và đừng coi `tokenCan()` là authorization duy nhất.

> [!WARNING]
> Khi kiểm tra, plaintext token không xuất hiện lần thứ hai trong log/database và token hết hạn/revoke bị từ chối; request SPA có thể làm `tokenCan()` true nên Policy vẫn bắt buộc.

Với SPA cookie, các app phải cùng top-level domain; cấu hình stateful domains gồm port nếu dùng, bật `$middleware->statefulApi()` trong `bootstrap/app.php`, CORS `supports_credentials`, cookie domain phù hợp và HTTP client gửi credentials/XSRF token. Flow thường bắt đầu bằng `GET /sanctum/csrf-cookie`, rồi login session bình thường; `/sanctum/csrf-cookie` chỉ khởi tạo CSRF cookie, không đăng nhập user. Khi gặp 401/419, phân biệt session hết hạn với CORS/stateful-domain sai cấu hình.

```php
// bootstrap/app.php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->statefulApi();
});

// Client khởi tạo CSRF trước POST /login; Axios cần withCredentials + withXSRFToken.
axios.get('/sanctum/csrf-cookie');
// Output: server đặt CSRF cookie trước login; request này chưa tạo authenticated session.
```

```php
$plainTextToken = $user->createToken(
    'mobile-device',
    ['orders:read'],
    now()->addWeek(),
)->plainTextToken;

// Chỉ trả plain-text token một lần qua TLS; không log hoặc lưu lại ở client không an toàn.
// Output: plaintext personal token chỉ xuất hiện ở lần phát hành; database giữ hash và metadata.
```

Protect route bằng `auth:sanctum`; middleware `abilities` yêu cầu mọi ability, còn `ability` yêu cầu ít nhất một. Ability là scope của token, không thay Policy kiểm tra actor có quyền trên resource cụ thể. Đặc biệt, `tokenCan()` trả `true` cho request SPA first-party; vì vậy Policy cần đồng thời kiểm tra user/resource ownership hoặc quyền nghiệp vụ.

- Token mặc định không hết hạn; đặt `expiration`, dùng expiry theo token khi phù hợp và schedule `sanctum:prune-expired`.
- Lưu token plaintext chỉ ở lần phát hành; thu hồi qua `currentAccessToken()->delete()` hoặc relationship tokens theo chính sách.
- `Sanctum::actingAs()` hữu ích test guard/ability; vẫn cần test policy, tenant isolation, CSRF/stateful domain và CORS riêng.
- Sanctum không phải OAuth authorization server. Khi cần delegated authorization/authorization code/client credentials theo chuẩn OAuth, cân nhắc Passport.

## Khi dùng

Dùng PAT cho mobile/third-party client với expiry/revocation rõ. Với first-party SPA, giữ cookie/CSRF flow và đừng coi `tokenCan()` là authorization duy nhất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [withHeader()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-withheader)
- [postJson()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-postjson)
- [Feature::define()](./catalog-06-first-party-packages-precognition-pennant-scout-sanctum-feature-define)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/precognition-pennant-scout-sanctum.md`.
- Bài nguồn: **Precognition, Pennant, Scout và Sanctum**; context: **Pennant: feature flag, rollout và giá trị cấu hình / Sanctum: SPA cookie hay personal access token**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
