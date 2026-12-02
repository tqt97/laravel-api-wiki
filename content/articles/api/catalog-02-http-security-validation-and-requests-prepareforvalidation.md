---
id: catalog-02-http-security-validation-and-requests-prepareforvalidation
title: prepareForValidation()
summary: "Tra cứu prepareForValidation(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, prepareforvalidation]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# prepareForValidation()

## Bản chất

`prepareForValidation()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Giới hạn numeric input trước rule so sánh / Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function prepareForValidation(): void
{
    $this->merge([
        'username' => mb_strtolower(trim((string) $this->input('username'))),
    ]);
}
// Output: normalization chạy trước rules; username đã canonicalize theo domain policy.
```

**Bản chất.** `prepareForValidation()` chỉ nên normalize/canonicalize input trước validation; không dùng nó để tin hoặc ghi đè actor, tenant hay ownership.

**Khi dùng.** Dùng cho canonicalization không có side effect, như trim, chuẩn hóa case hoặc ghép field phụ trợ. Không query/write DB, không thay actor/tenant từ client và không biến normalization thành business decision.

> [!NOTE]
> Test raw input trước/sau merge, field null/absent và duplicate representation. Giá trị được normalize vẫn phải qua rules; `prepareForValidation()` không phải sanitizer toàn diện.

Form Request gom `authorize()` và `rules()` cho một operation HTTP. Nó tự được container resolve trước khi controller method chạy. Dùng khi validation/authorization đủ đặc thù cho action; nếu nhiều entrypoint gọi cùng use case, giữ domain validation trong application/domain service thay vì chỉ đặt trong Form Request.

Chỉ normalize những field mà domain quy định rõ; không tự lowercase email/identifier nếu hệ thống cần giữ nguyên biểu diễn. Normalize không thay validation, authorization hay allowlist persistence; đừng merge derived trust flag/tenant ID từ input client.

```php
final class UpdatePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', $this->route('post')) ?? false;
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:160'],
            'body' => ['sometimes', 'required', 'string'],
            'published_at' => ['sometimes', 'nullable', 'date'],
        ];
    }
}
// Output: action chỉ nhận request sau khi policy của post và toàn bộ field contract cùng pass.
```

## Khi dùng

Dùng cho canonicalization không có side effect, như trim, chuẩn hóa case hoặc ghép field phụ trợ. Không query/write DB, không thay actor/tenant từ client và không biến normalization thành business decision.

## Khi không dùng

``` **Bản chất.** `prepareForValidation()` chỉ nên normalize/canonicalize input trước validation; không dùng nó để tin hoặc ghi đè actor, tenant hay ownership. Normalize không thay validation, authorization hay allowlist persistence; đừng merge derived trust flag/tenant ID từ input client.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Giới hạn numeric input trước rule so sánh / Form Request**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
