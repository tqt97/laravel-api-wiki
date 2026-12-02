---
id: catalog-06-first-party-packages-socialite-oauth-socialite-driver-user
title: Socialite::driver()->user()
summary: "Tra cứu Socialite::driver()->user(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / First-party Packages
language: PHP
source: Laravel Framework 13.x / api-catalog/06-first-party-packages/socialite-oauth.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, first-party-packages, socialite-driver-user]
related: [catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect, catalog-06-first-party-packages-socialite-oauth-userfromtoken-token, catalog-06-first-party-packages-socialite-oauth-asbotuser]
updated: 2026-12-02
---
# Socialite::driver()->user()

## Bản chất

`Socialite::driver()->user()` là API được tách riêng từ bài **Laravel Socialite và OAuth login**. Context nguồn: **Bảng tổng quan API / Redirect/callback: giữ state verification**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$providerUser = Socialite::driver('github')->user();

// Output: callback code được đổi thành provider profile sau khi state/session verification thành công.
```

**Bản chất.** `user()` chạy ở callback request, đọc credential do provider trả về rồi lấy profile theo driver. Đây là bước tạo provider identity trong application context; nó không tự quyết định account linking, authorization nội bộ hoặc session lifetime.

**Khi dùng.** Dùng sau callback đã được route đúng và session/state/PKCE contract còn hợp lệ. Map bằng `(provider, provider_user_id)` rồi áp dụng policy reauthentication nếu muốn link vào user hiện tại; không dùng email provider như unique identity tuyệt đối.

> [!IMPORTANT]
> Khi kiểm tra, state mismatch, consent denial, expired code, timeout và provider profile thiếu email phải không tạo session/link account. Unique index và conflict handling phải bảo vệ hai callback đồng thời.

## Khi dùng

Dùng sau callback đã được route đúng và session/state/PKCE contract còn hợp lệ. Map bằng `(provider, provider_user_id)` rồi áp dụng policy reauthentication nếu muốn link vào user hiện tại; không dùng email provider như unique identity tuyệt đối.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Socialite::driver()->redirect()](./catalog-06-first-party-packages-socialite-oauth-socialite-driver-redirect)
- [userFromToken($token)](./catalog-06-first-party-packages-socialite-oauth-userfromtoken-token)
- [asBotUser()](./catalog-06-first-party-packages-socialite-oauth-asbotuser)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/06-first-party-packages/socialite-oauth.md`.
- Bài nguồn: **Laravel Socialite và OAuth login**; context: **Bảng tổng quan API / Redirect/callback: giữ state verification**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
