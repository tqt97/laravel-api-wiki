---
id: catalog-02-http-security-validation-and-requests-rule-exists-where
title: Rule::exists(...)->where(...)
summary: "Tra cứu Rule::exists(...)->where(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, rule-exists-where]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# Rule::exists(...)->where(...)

## Bản chất

`Rule::exists(...)->where(...)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Validation\Rule;

$rules = [
    'project_id' => [
        'required',
        Rule::exists('projects', 'id')->where('tenant_id', $tenantId),
    ],
];
// Output: chỉ ID tồn tại trong scope bổ sung mới pass validation.
```

**Bản chất.** `exists()->where()` kiểm tra tồn tại trong scope bổ sung; nó không thay foreign key, authorization hoặc constraint lúc ghi.

**Khi dùng.** Dùng để reject sớm foreign ID ngoài tenant/parent scope trước service. Query phải dùng cùng connection/tenant context với write và database vẫn cần FK/constraint phù hợp.

> [!NOTE]
> Test ID có tồn tại nhưng khác tenant, soft-deleted và record vừa bị đổi trạng thái. `exists()` pass không khóa race giữa validation và insert/update.

## Khi dùng

Dùng để reject sớm foreign ID ngoài tenant/parent scope trước service. Query phải dùng cùng connection/tenant context với write và database vẫn cần FK/constraint phù hợp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
