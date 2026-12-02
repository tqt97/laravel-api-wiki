---
id: catalog-02-http-security-validation-and-requests-request-safe
title: $request->safe()
summary: "Tra cứu $request->safe(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, request-safe]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# $request->safe()

## Bản chất

`$request->safe()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = $request->safe()->only(['email', 'name']);
$service->updateProfile($request->user(), $payload);
// Output: ValidatedInput chỉ chứa field đã qua rules và được chọn trong allowlist.
```

**Bản chất.** `safe()` trả `ValidatedInput`, một wrapper cho dữ liệu đã qua validation với các phép lấy `only()`, `except()` và `all()`. Nó giới hạn payload đi tiếp nhưng không thêm actor, tenant, policy hoặc invariant domain vào dữ liệu.

**Khi dùng.** Dùng khi use case chỉ nhận một tập field rõ ràng hoặc cần tách payload đã validate khỏi raw request. Với command nghiệp vụ, hãy chuyển wrapper này thành DTO/command có identity và context do server dựng; không truyền toàn bộ `safe()->all()` vào mass assignment nếu rules có thể thay đổi.

> [!NOTE]
> Test field absent, excluded, prohibited và field hợp lệ nhưng không được chọn trong `only()`. `safe()` là allowlist của HTTP payload, không phải bằng chứng actor được phép sửa resource hoặc database đã chống race.

## Khi dùng

Dùng khi use case chỉ nhận một tập field rõ ràng hoặc cần tách payload đã validate khỏi raw request. Với command nghiệp vụ, hãy chuyển wrapper này thành DTO/command có identity và context do server dựng; không truyền toàn bộ `safe()->all()` vào mass assignment nếu rules có thể thay đổi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
