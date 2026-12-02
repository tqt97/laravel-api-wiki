---
id: catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-user
title: Auth::user()
summary: "Tra cứu Auth::user(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Auth & Frontend
language: PHP
source: Laravel Framework 13.x / api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-auth-frontend, auth-user]
related: [catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth, catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie]
updated: 2026-12-02
---
# Auth::user()

## Bản chất

`Auth::user()` là API được tách riêng từ bài **First-party auth và frontend adapters**. Context nguồn: **Tách authentication và authorization / Auth APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = Auth::user();

abort_unless($user, 401);

return OrderResource::collection(
    $user->orders()->latest('id')->paginate(20)
);
// Output: principal được resolve; danh sách vẫn phải scope theo user/tenant trước khi serialize.
```

**Bản chất.** `Auth::user()` resolve user từ default guard của request. Kết quả có thể là `null`; object user chỉ là identity input cho lớp authorization tiếp theo.

**Khi dùng.** Dùng ở application boundary để lấy actor, nhưng nên truyền actor vào Policy/service thay vì gọi global auth sâu trong domain. Đừng serialize toàn bộ user object; Resource phải allowlist field.

> [!WARNING]
> Khi kiểm tra, cùng request nhưng đổi default guard phải đổi principal hoặc trả `null` theo cấu hình; `Auth::user()` không được được dùng làm bằng chứng ownership nếu chưa chạy Policy.

## Khi dùng

Dùng ở application boundary để lấy actor, nhưng nên truyền actor vào Policy/service thay vì gọi global auth sâu trong domain. Đừng serialize toàn bộ user object; Resource phải allowlist field.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Auth::guard()](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth-guard)
- [auth](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-auth)
- [Sanctum SPA cookie](./catalog-18-first-party-auth-frontend-first-party-auth-and-frontend-adapters-sanctum-spa-cookie)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/18-first-party-auth-frontend/first-party-auth-and-frontend-adapters.md`.
- Bài nguồn: **First-party auth và frontend adapters**; context: **Tách authentication và authorization / Auth APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
