---
id: catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect
title: Socialite::driver()->redirect()
summary: "Tra cứu Socialite::driver()->redirect(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/socialite-oauth.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, socialite-driver-redirect]
related: [catalog-06-first-party-packages-socialite-oauth-socialite-driver-user, catalog-06-first-party-packages-socialite-oauth-userfromtoken-token, catalog-06-first-party-packages-socialite-oauth-asbotuser]
updated: 2026-12-02
---
# Socialite::driver()->redirect()

## Bản chất

`Socialite::driver()->redirect()` là API được tách riêng từ bài **Laravel Socialite và OAuth login**. Context nguồn: **Bảng tổng quan API / Redirect/callback: giữ state verification**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return Socialite::driver('github')
    ->scopes(['read:user', 'user:email'])
    ->redirect();

// Output: response 302 chứa authorization URL với state; browser tiếp tục tới GitHub.
```

**Bản chất.** `redirect()` tạo response điều hướng tới authorization endpoint của provider. Nó lưu/đính kèm state theo driver và chưa đổi authorization code thành identity local.

**Khi dùng.** Dùng ở request bắt đầu interactive login. Giữ session/cookie/state qua redirect; không dùng API này để xác thực token đã có hoặc tự coi redirect thành đăng nhập thành công.

> [!WARNING]
> Khi kiểm tra, response phải giữ đúng state/redirect contract và không nhận `return` URL tùy ý. Provider denial hoặc session mất state phải đi vào error path, không tạo local session.

## Khi dùng

Dùng ở request bắt đầu interactive login. Giữ session/cookie/state qua redirect; không dùng API này để xác thực token đã có hoặc tự coi redirect thành đăng nhập thành công.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Socialite::driver()->user()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-user)
- [userFromToken($token)](./catalog-06-first-party-packages-socialite-oauth-userfromtoken-token)
- [asBotUser()](./catalog-06-first-party-packages-socialite-oauth-asbotuser)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/socialite-oauth.md`.
- Bài nguồn: **Laravel Socialite và OAuth login**; context: **Bảng tổng quan API / Redirect/callback: giữ state verification**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
