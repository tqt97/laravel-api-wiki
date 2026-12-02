---
id: catalog-02-http-security-validation-and-requests-request
title: Request
summary: "Tra cứu Request: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, request]
related: [catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes, catalog-02-http-security-validation-and-requests-fails]
updated: 2026-12-02
---
# Request

## Bản chất

`Request` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Luồng quyết định / API cốt lõi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$email = $request->string('email')->trim()->toString();
$sort = $request->query('sort', 'created_at');
// Output: payload và query string được đọc từ đúng input bag; chưa có nghĩa đã validate.
```

**Bản chất.** Request là nguồn input thô. `input()` có thể hợp nhất payload/query, `query()` chỉ đọc query, còn typed accessor như `string()` trả wrapper đã ép kiểu.

**Khi dùng.** Chọn accessor theo contract của field và validate trước persistence/authorization. Không dùng input client cho tenant/user identity nếu identity phải lấy từ route/policy/session.

> [!NOTE]
> Test `age` absent, `null`, `''`, `'abc'` và `'18'`: typed accessor chỉ chuẩn hóa cách đọc, không quyết định input có hợp lệ. Identity từ `route('project')`/`user()` phải tách khỏi mọi `user_id`/`tenant_id` client gửi lên.

## Khi dùng

Chọn accessor theo contract của field và validate trước persistence/authorization. Không dùng input client cho tenant/user identity nếu identity phải lấy từ route/policy/session.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)
- [fails()](./catalog-02-http-security-validation-and-requests-fails)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Luồng quyết định / API cốt lõi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
