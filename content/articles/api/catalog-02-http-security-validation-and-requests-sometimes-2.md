---
id: catalog-02-http-security-validation-and-requests-sometimes-2
title: sometimes()
summary: "Tra cứu sometimes(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, sometimes]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# sometimes()

## Bản chất

`sometimes()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Error response contract / Chọn nhanh**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$validator = Validator::make($data, [
    'discount_code' => ['nullable', 'string'],
]);

$validator->sometimes('discount_amount', ['required', 'numeric', 'min:0'], function (Fluent $input) {
    return $input->discount_code !== null;
});

// Output: discount_amount chỉ bắt buộc khi discount_code hiện diện.
```

**Bản chất.** `sometimes()` thêm rules conditionally dựa trên toàn bộ input đã đưa vào validator. Nó khác `sometimes` rule: method này quyết định có gắn rules hay không.

**Khi dùng.** Callback chỉ nên đọc input và trả boolean. Nếu cần invariant sau toàn bộ rules, dùng `after()`; nếu field bị cấm trong một trạng thái, dùng `prohibited_if`.

> [!NOTE]
> Test callback condition với field absent, `null`, empty string và giá trị hợp lệ; đồng thời phân biệt method `sometimes()` với rule string `sometimes`. Callback chỉ quyết định gắn rule, không phải nơi thực hiện authorization hay ghi database.

- Endpoint đơn giản: `$request->validate()` rồi truyền validated DTO/payload.
- Action có policy và rules riêng: Form Request.
- Rule dùng lại ở nhiều boundary: custom Rule class.
- Invariant cần database state hiện hành: kiểm tra lại trong transaction và constraint/lock.
- Payload có nested arrays: validate key shape, field whitelist và từng item.
- Multi-step wizard: `Validator::make()`/`sometimes()` hoặc validate từng bước, tránh một rule bag khó hiểu.

## Khi dùng

Callback chỉ nên đọc input và trả boolean. Nếu cần invariant sau toàn bộ rules, dùng `after()`; nếu field bị cấm trong một trạng thái, dùng `prohibited_if`.

## Khi không dùng

- Multi-step wizard: `Validator::make()`/`sometimes()` hoặc validate từng bước, tránh một rule bag khó hiểu.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Error response contract / Chọn nhanh**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
