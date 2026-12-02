---
id: catalog-02-http-security-validation-and-requests-rule-enum-status-class
title: Rule::enum(Status::class)
summary: "Tra cứu Rule::enum(Status::class): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, rule-enum-status-class]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# Rule::enum(Status::class)

## Bản chất

`Rule::enum(Status::class)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Validation\Rule;

$rules = [
    'status' => [Rule::enum(Status::class)],
];
// Output: value ngoài Status bị lỗi validation; value hợp lệ đi tiếp vào validated payload.
```

**Bản chất.** `Rule::enum()` đối chiếu input với backing value/case của enum được chỉ định; nó không tự cast arbitrary string thành domain object và không kiểm tra quyền của state đó.

**Khi dùng.** Dùng khi miền giá trị hữu hạn và cần một contract thống nhất giữa request/service. Sau validation vẫn map về enum/domain value trước persistence và kiểm tra transition hợp lệ, ví dụ không cho `cancelled → paid` chỉ vì enum hợp lệ.

> [!NOTE]
> Test backing value sai kiểu, case khác nhau và transition nghiệp vụ. “Enum hợp lệ” chỉ nói input thuộc tập giá trị, không nói actor được phép chọn giá trị đó.

## Khi dùng

Dùng khi miền giá trị hữu hạn và cần một contract thống nhất giữa request/service. Sau validation vẫn map về enum/domain value trước persistence và kiểm tra transition hợp lệ, ví dụ không cho `cancelled → paid` chỉ vì enum hợp lệ.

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
