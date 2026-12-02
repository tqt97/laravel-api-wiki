---
id: catalog-06-first-party-packages-socialite-oauth-userfromtoken-token
title: userFromToken($token)
summary: "Tra cứu userFromToken($token): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/socialite-oauth.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, userfromtoken-token]
related: [catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect, catalog-06-first-party-packages-socialite-oauth-socialite-driver-user, catalog-06-first-party-packages-socialite-oauth-asbotuser]
updated: 2026-12-02
---
# userFromToken($token)

## Bản chất

`userFromToken($token)` là API được tách riêng từ bài **Laravel Socialite và OAuth login**. Context nguồn: **Identity provider không phải user nội bộ / Stateless token lookup và Slack bot**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$providerUser = Socialite::driver('github')->userFromToken($accessToken);

// Output: profile từ access token hiện có; không tạo redirect/session OAuth mới.
```

**Bản chất.** `userFromToken()` gọi provider bằng access token đã có và trả về profile/principal tương ứng. Nó không tạo authorization redirect, không tự lưu session và không chứng minh token thuộc user đang đăng nhập trong ứng dụng.

**Khi dùng.** Dùng cho token lookup đã có ownership/expiry/scope policy. Token là secret; không nhận token tùy ý từ client rồi gọi provider mà thiếu authorization và rate limit.

> [!NOTE]
> Khi kiểm tra, token hết hạn, sai scope hoặc thuộc tenant khác phải bị provider/application reject và không tạo local session; access token không xuất hiện trong log.

## Khi dùng

Dùng cho token lookup đã có ownership/expiry/scope policy. Token là secret; không nhận token tùy ý từ client rồi gọi provider mà thiếu authorization và rate limit.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Socialite::driver()->redirect()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect)
- [Socialite::driver()->user()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-user)
- [asBotUser()](./catalog-06-first-party-packages-socialite-oauth-asbotuser)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/socialite-oauth.md`.
- Bài nguồn: **Laravel Socialite và OAuth login**; context: **Identity provider không phải user nội bộ / Stateless token lookup và Slack bot**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
