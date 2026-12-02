---
id: catalog-02-http-security-validation-and-requests-rule-foreach-callback
title: Rule::forEach($callback)
summary: "Tra cứu Rule::forEach($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, rule-foreach-callback]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# Rule::forEach($callback)

## Bản chất

`Rule::forEach($callback)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **`sometimes`, `nullable`, `present`, `prohibited` / Rules nâng cao**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Validation\Rule;

$rules = [
    'items' => ['required', 'array', 'min:1'],
    'items.*.sku' => Rule::forEach(function (string|null $value, string $attribute): array {
        return [
            'required',
            'string',
            Rule::exists('product_variants', 'sku')->where('active', true),
        ];
    }),
];
// Output: mỗi phần tử nested có rule riêng; lỗi được gắn đúng attribute index.
```

**Bản chất.** `Rule::forEach()` nhận từng value/attribute của mảng nested để tạo rule riêng; callback chạy theo phần tử và có thể làm chi phí tăng tuyến tính hoặc N+1 nếu query bên trong.

**Khi dùng.** Dùng khi rule phụ thuộc index/item như SKU theo loại sản phẩm. Preload lookup cần thiết trước validation, giới hạn số phần tử và để callback chủ yếu compose rule thuần.

> [!NOTE]
> Test empty array, duplicate item, malformed element và payload lớn. Đừng để mỗi callback tự query tenant/resource vì validation sẽ thành một fan-out database không kiểm soát.

## Khi dùng

Dùng khi rule phụ thuộc index/item như SKU theo loại sản phẩm. Preload lookup cần thiết trước validation, giới hạn số phần tử và để callback chủ yếu compose rule thuần.

## Khi không dùng

Đừng để mỗi callback tự query tenant/resource vì validation sẽ thành một fan-out database không kiểm soát.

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
