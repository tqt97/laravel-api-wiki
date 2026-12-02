---
id: catalog-04-content-presentation-localization-and-string-apis-str-password
title: Str::password(...)
summary: "Tra cứu Str::password(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Content & Presentation
language: PHP
source: Laravel Framework 13.x / api-catalog/04-content-presentation/localization-and-string-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, content-presentation, str-password]
related: [catalog-04-content-presentation-localization-and-string-apis-api-516, catalog-04-content-presentation-localization-and-string-apis-trans, catalog-04-content-presentation-localization-and-string-apis-app-setlocale]
updated: 2026-12-02
---
# Str::password(...)

## Bản chất

`Str::password(...)` là API được tách riêng từ bài **Localization, pluralization và String APIs**. Context nguồn: **Number locale/currency có scope / String helpers và fluent `Str::of()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$temporaryPassword = Str::password(20);
// Output: password candidate dài theo policy; chưa được hash và không được lưu plaintext.
```

**Bản chất.** `Str::password()` tạo password candidate theo policy ký tự của helper, không tạo account credential hoàn chỉnh. Nó không hash, không gửi an toàn, không cấp reset token và không áp dụng password history/rotation.

**Khi dùng.** Dùng cho flow cấp mật khẩu tạm thời khi bước kế tiếp gọi `Hash::make()` và ép đổi mật khẩu. Nếu cần token machine-to-machine, dùng token generator/lifecycle phù hợp thay vì biến password thành bearer credential.

> [!WARNING]
> Khi kiểm tra, plaintext chỉ tồn tại trong scope gửi/ghi hash được kiểm soát, không xuất hiện trong log hoặc exception; credential hết hạn và bị revoke theo policy. Không đưa password candidate vào URL hoặc queue payload không mã hóa.

## Khi dùng

Dùng cho flow cấp mật khẩu tạm thời khi bước kế tiếp gọi `Hash::make()` và ép đổi mật khẩu. Nếu cần token machine-to-machine, dùng token generator/lifecycle phù hợp thay vì biến password thành bearer credential.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [__()](./catalog-04-content-presentation-localization-and-string-apis-api-516)
- [trans()](./catalog-04-content-presentation-localization-and-string-apis-trans)
- [App::setLocale(...)](./catalog-04-content-presentation-localization-and-string-apis-app-setlocale)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/04-content-presentation/localization-and-string-apis.md`.
- Bài nguồn: **Localization, pluralization và String APIs**; context: **Number locale/currency có scope / String helpers và fluent `Str::of()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
