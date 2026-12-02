---
id: catalog-02-http-security-authentication-session-and-crypto-crypt-encryptstring
title: Crypt::encryptString()
summary: "Tra cứu Crypt::encryptString(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, crypt-encryptstring]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# Crypt::encryptString()

## Bản chất

`Crypt::encryptString()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Email verification / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ciphertext = Crypt::encryptString($providerToken);

try {
    $plaintext = Crypt::decryptString($ciphertext);
} catch (DecryptException $e) {
    $plaintext = null; // key/ciphertext/MAC không hợp lệ
}

// Output: ciphertext không đọc được nếu thiếu APP_KEY; plaintext chỉ tồn tại ở server.
```

**Bản chất.** `Crypt` mã hóa đối xứng có kiểm tra integrity, nên dữ liệu có thể giải mã lại nhưng phụ thuộc `APP_KEY`. Ciphertext không phù hợp để tìm kiếm hoặc index theo plaintext.

**Khi dùng.** Dùng cho secret cần đọc lại như refresh token của provider; quản lý key trong secret manager và lập kế hoạch rotation. Không dùng cho password, không log plaintext, và không coi encryption là authorization.

> [!NOTE]
> Test round-trip plaintext, dữ liệu Unicode/empty string và lỗi khi ciphertext bị sửa. `Crypt` phụ thuộc `APP_KEY`: rotation cần migration/key versioning có kế hoạch, còn ciphertext không thể dùng như cột searchable hoặc equality filter thông thường.

| Yêu cầu | API | Ranh giới cần nhớ |
| --- | --- | --- |
| Xác định user trong request | Guard / `Auth` | Không cấp quyền lên resource |
| Chặn action theo model | Gate/Policy | Không dựa mỗi middleware `auth` |
| Lưu state tạm qua web requests | Session | Không dùng thay database/workflow state |
| Lưu password | `Hash::make/check` | Một chiều, work factor cấu hình được |
| Lưu secret cần đọc lại | `Crypt` hoặc encrypted cast | Quản lý APP_KEY/rotation, không query plaintext |
| Gửi API request đã xác thực | Guard/token system phù hợp | Web session khác bearer token/Sanctum/Passport |
| Khôi phục tài khoản | `Password` broker | Status không tiết lộ email tồn tại; link/token là secret |
| Bắt buộc xác minh email | `MustVerifyEmail` + `verified` | Chỉ xác minh identity contact, không cấp quyền lên resource |

## Khi dùng

Dùng cho secret cần đọc lại như refresh token của provider; quản lý key trong secret manager và lập kế hoạch rotation. Không dùng cho password, không log plaintext, và không coi encryption là authorization.

## Khi không dùng

| Yêu cầu | API | Ranh giới cần nhớ | | --- | --- | --- | | Xác định user trong request | Guard / `Auth` | Không cấp quyền lên resource | | Chặn action theo model | Gate/Policy | Không dựa mỗi middleware `auth` | | Lưu state tạm qua web requests | Session | Không dùng thay database/workflow state | | Lưu password | `Hash::make/check` | Một chiều, work factor cấu hình được | | Lưu secret cần đọc lại | `Crypt` hoặc encrypted cast | Quản lý APP_KEY/rotation, không query plaintext | | Gửi API request đã xác thực | Guard/token system phù hợp | Web session khác bearer token/Sanctum/Passport | | Khôi phục tài khoản | `Password` broker | Status không tiết lộ email tồn tại; link/token là secret | | Bắt buộc xác minh email | `MustVerifyEmail` + `verified` | Chỉ xác minh identity contact, không cấp quyền lên resource |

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
