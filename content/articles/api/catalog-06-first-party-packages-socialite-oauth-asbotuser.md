---
id: catalog-06-first-party-packages-socialite-oauth-asbotuser
title: asBotUser()
summary: "Tra cứu asBotUser(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/socialite-oauth.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, asbotuser]
related: [catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect, catalog-06-first-party-packages-socialite-oauth-socialite-driver-user, catalog-06-first-party-packages-socialite-oauth-userfromtoken-token]
updated: 2026-12-02
---
# asBotUser()

## Bản chất

`asBotUser()` là API được tách riêng từ bài **Laravel Socialite và OAuth login**. Context nguồn: **Identity provider không phải user nội bộ / Stateless token lookup và Slack bot**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Socialite::driver('slack')
    ->asBotUser()
    ->userFromToken($botToken);

// Output: identity bot/app của workspace, không phải end-user OAuth identity.
```

**Bản chất.** `asBotUser()` đổi provider client sang bot/app principal cho flow Slack; token trả về đại diện workspace/app, không phải identity end-user và không nên tự map thành local user.

**Khi dùng.** Dùng cho Slack bot integration cần app/bot principal. Tách bot credential khỏi user credential và map capability theo workspace/tenant; không cấp quyền user chỉ vì bot gọi thành công.

> [!NOTE]
> Khi kiểm tra, principal trả về là bot/app của workspace, không được gán quyền end-user chỉ vì provider call thành công.

`userFromToken($token)` lấy profile bằng access token đã có, không phải interactive login flow; token ownership, validity, expiry và scope phải được kiểm soát. Với Slack bot, gọi `asBotUser()` cả lúc redirect lẫn callback; bot token đại diện workspace/app và không đồng nghĩa user identity token.

## Khi dùng

Dùng cho Slack bot integration cần app/bot principal. Tách bot credential khỏi user credential và map capability theo workspace/tenant; không cấp quyền user chỉ vì bot gọi thành công.

## Khi không dùng

``` **Bản chất.** `asBotUser()` đổi provider client sang bot/app principal cho flow Slack; token trả về đại diện workspace/app, không phải identity end-user và không nên tự map thành local user.

## API liên quan

- [Socialite::driver()->redirect()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect)
- [Socialite::driver()->user()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-user)
- [userFromToken($token)](./catalog-06-first-party-packages-socialite-oauth-userfromtoken-token)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/socialite-oauth.md`.
- Bài nguồn: **Laravel Socialite và OAuth login**; context: **Identity provider không phải user nội bộ / Stateless token lookup và Slack bot**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
