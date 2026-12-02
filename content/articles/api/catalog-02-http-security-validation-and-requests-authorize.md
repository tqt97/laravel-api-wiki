---
id: catalog-02-http-security-validation-and-requests-authorize
title: authorize()
summary: "Tra cứu authorize(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, authorize]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# authorize()

## Bản chất

`authorize()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Giới hạn numeric input trước rule so sánh / Form Request**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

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
// Output: authorize=false tạo authorization failure trước controller; chỉ payload đã pass rules mới được đưa vào action.
```

**Bản chất.** `authorize()` quyết định actor có được thực hiện operation hay không trước khi rules chạy; nó không thay thế Policy cho mọi resource.

**Khi dùng.** Dùng cho check request-level như user đã đăng nhập hoặc route action phù hợp; với model/tenant hãy gọi Policy bằng route-bound resource. `authorize()` false xảy ra trước rules nên không dùng nó để trả field validation errors.

> [!NOTE]
> Test `authorize()` false riêng với invalid payload: response phải là authorization failure, không phải validation 422. Không lấy `user_id`/`tenant_id` từ input để quyết định quyền.

## Khi dùng

Dùng cho check request-level như user đã đăng nhập hoặc route action phù hợp; với model/tenant hãy gọi Policy bằng route-bound resource. `authorize()` false xảy ra trước rules nên không dùng nó để trả field validation errors.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
