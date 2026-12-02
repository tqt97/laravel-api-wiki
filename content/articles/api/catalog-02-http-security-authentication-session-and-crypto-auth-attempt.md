---
id: catalog-02-http-security-authentication-session-and-crypto-auth-attempt
title: Auth::attempt()
summary: "Tra cứu Auth::attempt(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/authentication-session-and-crypto.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, auth-attempt]
related: [catalog-02-http-security-authentication-session-and-crypto-auth-oncebasic, catalog-02-http-security-authentication-session-and-crypto-auth-logout, catalog-02-http-security-authentication-session-and-crypto-invalidate]
updated: 2026-12-02
---
# Auth::attempt()

## Bản chất

`Auth::attempt()` là API được tách riêng từ bài **Authentication, Session, Hashing và Encryption**. Context nguồn: **Email verification / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$credentials = $request->validate([
    'email' => ['required', 'email'],
    'password' => ['required', 'string'],
]);

$ok = Auth::attempt($credentials, remember: false);
$principal = Auth::user();

// Output: $ok là true/false; $principal là User|null trong guard hiện tại.
```

**Bản chất.** `Auth::attempt()` dùng provider của guard để tìm user, kiểm tra password đã hash rồi ghi authenticated identity vào session khi thành công. `Auth::user()` chỉ đọc principal đã được guard resolve; nó không tự kiểm tra policy hay tenant scope.

**Khi dùng.** Dùng `attempt()` ở login boundary, gọi `session()->regenerate()` ngay sau khi thành công, rồi dùng Policy/Gate cho resource. Dùng `Auth::guard('admin')` nếu ứng dụng có nhiều guard; đừng trộn user provider của guard này với guard khác.

> [!NOTE]
> Chỉ gọi `regenerate()` sau attempt thành công; nếu attempt fail thì không tạo authenticated session. Test session ID trước/sau login, remember-me và actor đúng guard; `Auth::user()` vẫn không thay policy hoặc tenant scope.

## Khi dùng

Dùng `attempt()` ở login boundary, gọi `session()->regenerate()` ngay sau khi thành công, rồi dùng Policy/Gate cho resource. Dùng `Auth::guard('admin')` nếu ứng dụng có nhiều guard; đừng trộn user provider của guard này với guard khác.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
