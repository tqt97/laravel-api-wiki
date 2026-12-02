---
id: catalog-02-http-security-validation-and-requests-rule-when-condition-then-else
title: Rule::when($condition, $then, $else)
summary: "Tra cứu Rule::when($condition, $then, $else): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, rule-when-condition-then-else]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# Rule::when($condition, $then, $else)

## Bản chất

`Rule::when($condition, $then, $else)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Validation\Rule;

$rules = [
    'company_name' => [
        'string',
        Rule::when($isBusiness, ['required', 'max:160'], ['nullable', 'max:80']),
    ],
];
// Output: validator chỉ nhận branch rule tương ứng với condition.
```

**Bản chất.** `Rule::when()` conditionally thêm rule vào validator lúc rules được build; nó không phải conditional authorization và không trì hoãn việc kiểm tra tới khi field khác đã được normalize.

**Khi dùng.** Dùng cho khác biệt contract theo request context đã tin cậy, chẳng hạn account type hoặc route action. Với điều kiện phụ thuộc actor/resource, resolve context từ server và giữ query/policy ngoài closure.

> [!NOTE]
> Test condition lấy từ server-trusted context ở cả hai nhánh, cùng absent/null field. `Rule::when()` chỉ compose rules; nó không authorize actor và không được dùng để âm thầm cho phép field nhạy cảm — dùng `prohibited_if`/allowlist khi field phải bị cấm.

## Khi dùng

Dùng cho khác biệt contract theo request context đã tin cậy, chẳng hạn account type hoặc route action. Với điều kiện phụ thuộc actor/resource, resolve context từ server và giữ query/policy ngoài closure.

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
