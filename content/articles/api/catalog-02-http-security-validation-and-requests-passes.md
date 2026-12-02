---
id: catalog-02-http-security-validation-and-requests-passes
title: passes()
summary: "Tra cứu passes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, passes]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-fails]
updated: 2026-12-02
---
# passes()

## Bản chất

`passes()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Luồng quyết định / API cốt lõi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$validator = Validator::make($input, $rules);
$accepted = $validator->passes();
$rejected = $validator->fails();
// Output: passes() và fails() trả hai boolean đối nghịch; lỗi chi tiết nằm trong $validator->errors().
```

**Bản chất.** `passes()` chạy validator và trả `true` khi không có lỗi; `fails()` là nhánh phủ định để đọc flow thất bại. Cả hai chỉ trả boolean, không tự redirect, throw hay tạo JSON response; chúng cũng không làm write sau đó trở nên atomic.

**Khi dùng.** Dùng cho flow cần tự chọn response hoặc gom nhiều kết quả; chọn một nhánh kiểm tra rõ ràng thay vì gọi cả hai trong production code. Luôn đọc `errors()` khi fail và không coi boolean pass là authorization.

> [!NOTE]
> Sau `passes()`, đọc `errors()` khi fail và `validated()` khi pass. Test duplicate/concurrent write riêng vì `unique`/`exists` chỉ là pre-check trước database constraint.

## Khi dùng

Dùng cho flow cần tự chọn response hoặc gom nhiều kết quả; chọn một nhánh kiểm tra rõ ràng thay vì gọi cả hai trong production code. Luôn đọc `errors()` khi fail và không coi boolean pass là authorization.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [fails()](./catalog-02-http-security-validation-and-requests-fails)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Luồng quyết định / API cốt lõi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
