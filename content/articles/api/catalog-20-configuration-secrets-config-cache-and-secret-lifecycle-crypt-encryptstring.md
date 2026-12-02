---
id: catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-crypt-encryptstring
title: Crypt::encryptString()
summary: "Tra cứu Crypt::encryptString(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Configuration & Secrets
language: PHP
source: Laravel Framework 13.x / api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, configuration-secrets, crypt-encryptstring]
related: [catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config, catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2]
updated: 2026-12-02
---
# Crypt::encryptString()

## Bản chất

`Crypt::encryptString()` là API được tách riêng từ bài **Config cache và secret lifecycle**. Context nguồn: **Cache artifact và process lifecycle / Secret rotation**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ciphertext = Crypt::encryptString($value);
$plaintext = Crypt::decryptString($ciphertext);

// Output: value được mã hóa/giải mã bằng APP_KEY; ciphertext cũ phụ thuộc key đã dùng lúc encrypt.
```

**Bản chất.** `Crypt` cung cấp confidentiality/integrity cho application value bằng `APP_KEY`. Nó không phải password hash và không tự hỗ trợ key rotation cho dữ liệu đã persist.

**Khi dùng.** Dùng cho dữ liệu cần giải mã lại, bảo vệ key bằng secret manager và kiểm soát access. Với Laravel hỗ trợ previous encryption keys, khai báo danh sách key cũ phân tách bằng dấu phẩy trong `APP_PREVIOUS_KEYS` trong migration window; giá trị này được nạp ở config bootstrap nên thay đổi nó phải đi cùng rebuild cache/restart process. Chỉ phát hành ciphertext bằng `APP_KEY` hiện tại, re-encrypt dần rồi mới revoke key cũ.

> [!WARNING]
> Đổi `APP_KEY` mù có thể làm cookie, session hoặc encrypted attributes cũ không giải mã được.

> [!IMPORTANT]
> Tiêu chí kiểm chứng rotation: sau rebuild/restart, ciphertext tạo bằng key cũ đọc được trong migration window qua `APP_PREVIOUS_KEYS`, ciphertext mới chỉ dùng key hiện tại, và dữ liệu đã migrate phải decrypt được sau khi revoke key cũ theo kế hoạch.

## Khi dùng

Dùng cho dữ liệu cần giải mã lại, bảo vệ key bằng secret manager và kiểm soát access. Với Laravel hỗ trợ previous encryption keys, khai báo danh sách key cũ phân tách bằng dấu phẩy trong `APP_PREVIOUS_KEYS` trong migration window; giá trị này được nạp ở config bootstrap nên thay đổi nó phải đi cùng rebuild cache/restart process. Chỉ phát hành ciphertext bằng `APP_KEY` hiện tại, re-encrypt dần rồi mới revoke key cũ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [env()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-env)
- [config()](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config)
- [config([...])](./catalog-20-configuration-secrets-config-cache-and-secret-lifecycle-config-2)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/20-configuration-secrets/config-cache-and-secret-lifecycle.md`.
- Bài nguồn: **Config cache và secret lifecycle**; context: **Cache artifact và process lifecycle / Secret rotation**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
