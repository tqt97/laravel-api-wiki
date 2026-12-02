---
id: catalog-02-http-security-validation-and-requests-prohibited
title: prohibited
summary: "Tra cứu prohibited: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, prohibited]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# prohibited

## Bản chất

`prohibited` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rules = [
    'nickname' => ['sometimes', 'nullable', 'string', 'max:80'],
    'timezone' => ['present', 'nullable', 'timezone'],
    'is_admin' => ['prohibited'],
];
// Output: nickname có thể vắng mặt/null; timezone phải xuất hiện; is_admin xuất hiện sẽ fail.
```

**Bản chất.** `sometimes` điều khiển việc field có được validate khi vắng mặt; `nullable` cho phép null sau khi field được xét; `present` yêu cầu key tồn tại; `prohibited` loại field khỏi contract. Chúng điều khiển input/payload, không cấp quyền hay quyết định ownership.

**Khi dùng.** Dùng `sometimes|nullable` cho PATCH có semantics “không gửi = giữ nguyên, gửi null = xóa”; dùng `present` khi cần phân biệt missing với null; dùng `prohibited*` để reject field không được phép theo trạng thái. Xác định middleware convert empty string thành null trước khi thiết kế rule.

> [!NOTE]
> Test bốn trạng thái: field absent, null, empty string và value hợp lệ; test thêm `validated()` output để biết field bị loại hay bị reject. Không dùng `nullable` để thay thế authorization hoặc allowlist persistence.

## Khi dùng

Dùng `sometimes|nullable` cho PATCH có semantics “không gửi = giữ nguyên, gửi null = xóa”; dùng `present` khi cần phân biệt missing với null; dùng `prohibited*` để reject field không được phép theo trạng thái. Xác định middleware convert empty string thành null trước khi thiết kế rule.

## Khi không dùng

Không dùng `nullable` để thay thế authorization hoặc allowlist persistence.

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
