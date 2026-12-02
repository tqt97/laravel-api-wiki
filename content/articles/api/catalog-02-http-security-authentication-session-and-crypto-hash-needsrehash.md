---
id: catalog-02-http-security-authentication-session-and-crypto-hash-needsrehash
title: Hash::needsRehash()
summary: "Tra cứu Hash::needsRehash(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, hash-needsrehash]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# Hash::needsRehash()

## Bản chất

`Hash::needsRehash()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Email verification / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$storedHash = Hash::make($plainPassword);
$valid = Hash::check($candidatePassword, $storedHash);
$upgrade = Hash::needsRehash($storedHash);

// Output: $storedHash là chuỗi hash salted; $valid và $upgrade là boolean.
```

**Bản chất.** `Hash::make()` tạo password hash một chiều với salt/work factor do driver cấu hình; `check()` xác minh candidate mà không giải mã hash. `needsRehash()` phát hiện hash cũ để nâng work factor sau một lần login hợp lệ.

**Khi dùng.** Chỉ lưu hash, không lưu plaintext và không dùng `Crypt` cho password. Nếu `needsRehash()` là `true`, cập nhật hash trong cùng flow sau khi xác minh thành công; không coi validation `email/password` là bằng chứng user tồn tại.

> [!NOTE]
> `Hash::check()` chỉ trả lời candidate có khớp hash hay không; nó không phục hồi password và không nên được gọi để so sánh dữ liệu khác. Chỉ gọi `needsRehash()` sau khi `check()` pass, rồi update hash trong cùng flow login và test cả hash cost/driver cũ.

## Khi dùng

Chỉ lưu hash, không lưu plaintext và không dùng `Crypt` cho password. Nếu `needsRehash()` là `true`, cập nhật hash trong cùng flow sau khi xác minh thành công; không coi validation `email/password` là bằng chứng user tồn tại.

## Khi không dùng

> [!NOTE] > `Hash::check()` chỉ trả lời candidate có khớp hash hay không; nó không phục hồi password và không nên được gọi để so sánh dữ liệu khác.

## API liên quan

- [Auth::onceBasic()](./catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic)
- [Auth::logout()](./catalog-02-http-security-authentication-session-and-crypto-auth-logout)
- [invalidate()](./catalog-02-http-security-authentication-session-and-crypto-invalidate)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/authentication-session-and-crypto.md`.
- Bài nguồn: **Authentication, Session, Hashing và Encryption**; context: **Email verification / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
