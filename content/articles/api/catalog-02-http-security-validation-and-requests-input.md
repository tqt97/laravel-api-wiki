---
id: catalog-02-http-security-validation-and-requests-input
title: input()
summary: "Tra cứu input(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, input]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# input()

## Bản chất

`input()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Luồng quyết định / API cốt lõi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$email = $request->input('email');
$sort = $request->input('sort', 'created_at');

// Output: đọc input theo request contract; chưa có nghĩa là dữ liệu đã hợp lệ.
```

**Bản chất.** `input()` đọc một key từ input hợp nhất của request; nó không tự ép kiểu, whitelist hay validate. Khi nguồn dữ liệu phải là query string, dùng `query()` để tránh nhập nhằng contract.

**Khi dùng.** Dùng trước validation chỉ cho normalization nhẹ; sau đó chuyển sang `validated()`/`safe()` để ghi dữ liệu. Không dùng `$request->all()` làm payload mass assignment.

> [!NOTE]
> Accessor chỉ đọc dữ liệu; trước khi gọi service hãy xác định rõ field nào đến từ route/session và field nào do client cung cấp. Không cho client gửi `user_id`, `tenant_id` hoặc ownership key rồi dùng nó làm identity đã tin cậy.

## Khi dùng

Dùng trước validation chỉ cho normalization nhẹ; sau đó chuyển sang `validated()`/`safe()` để ghi dữ liệu. Không dùng `$request->all()` làm payload mass assignment.

## Khi không dùng

Khi nguồn dữ liệu phải là query string, dùng `query()` để tránh nhập nhằng contract.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Luồng quyết định / API cốt lõi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
