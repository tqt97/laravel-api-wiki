---
id: catalog-02-http-security-validation-and-requests-validator-make-data-rules
title: Validator::make($data, $rules)
summary: "Tra cứu Validator::make($data, $rules): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, validator-make-data-rules]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-passes, catalog-02-http-security-validation-and-requests-fails]
updated: 2026-12-02
---
# Validator::make($data, $rules)

## Bản chất

`Validator::make($data, $rules)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Luồng quyết định / API cốt lõi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Carbon\CarbonImmutable;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Validator;

$validator = Validator::make($data, [
    'email' => ['required', 'email'],
    'project_id' => [Rule::exists('projects', 'id')->where('tenant_id', $tenantId)],
]);

if ($validator->fails()) {
    return response()->json(['errors' => $validator->errors()], 422);
}
// Output: validation result và error bag được caller kiểm soát; database vẫn bảo vệ invariant.
```

**Bản chất.** `Validator::make()` tạo validator thủ công, phù hợp nhiều phase hoặc custom response. Nó không tự authorize user và không khóa race giữa validation với write.

**Khi dùng.** Dùng Form Request cho HTTP operation chuẩn; dùng factory khi validation là một bước trong command/service và cần kiểm soát failure path.

> [!NOTE]
> `exists`/`unique` chạy trước write nên hai request vẫn có thể cùng pass. Bắt lỗi constraint ở service/repository và map lại error contract; đừng coi validation query là lock.

## Khi dùng

Dùng Form Request cho HTTP operation chuẩn; dùng factory khi validation là một bước trong command/service và cần kiểm soát failure path.

## Khi không dùng

Bắt lỗi constraint ở service/repository và map lại error contract; đừng coi validation query là lock.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)
- [fails()](./catalog-02-http-security-validation-and-requests-fails)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Luồng quyết định / API cốt lõi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
