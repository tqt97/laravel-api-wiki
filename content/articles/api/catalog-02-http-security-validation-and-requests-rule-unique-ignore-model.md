---
id: catalog-02-http-security-validation-and-requests-rule-unique-ignore-model
title: Rule::unique(...)->ignore($model)
summary: "Tra cứu Rule::unique(...)->ignore($model): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, rule-unique-ignore-model]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# Rule::unique(...)->ignore($model)

## Bản chất

`Rule::unique(...)->ignore($model)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Validation\Rule;

$rules = [
    'email' => [
        'required',
        'email',
        Rule::unique('users', 'email')->ignore($user),
    ],
];
// Output: bản ghi hiện tại không tự đụng unique; bản ghi khác cùng value vẫn bị từ chối.
```

**Bản chất.** `ignore($model)` loại trừ đúng model đang update; model phải được resolve từ server, không lấy ID ignore từ request.

**Khi dùng.** Dùng update khi bỏ qua chính record hiện tại đã resolve/authorize. Nếu unique key có tenant scope, thêm `where()` tương ứng; vẫn cần unique index để thắng race.

> [!NOTE]
> Truyền model/key từ server, không truyền raw request ID vào `ignore()`. Test đổi tenant, đổi record và hai request cùng chiếm một giá trị unique.

## Khi dùng

Dùng update khi bỏ qua chính record hiện tại đã resolve/authorize. Nếu unique key có tenant scope, thêm `where()` tương ứng; vẫn cần unique index để thắng race.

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
