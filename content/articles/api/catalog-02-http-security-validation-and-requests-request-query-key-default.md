---
id: catalog-02-http-security-validation-and-requests-request-query-key-default
title: $request->query($key, $default)
summary: "Tra cứu $request->query($key, $default): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, request-query-key-default]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# $request->query($key, $default)

## Bản chất

`$request->query($key, $default)` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **Luồng quyết định / API cốt lõi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$sort = $request->query('sort', 'created_at');
$page = $request->query('page', 1);
// Output: chỉ đọc giá trị từ query string; body cùng tên không ghi đè kết quả.
```

**Bản chất.** `query()` đọc riêng query bag của request và trả giá trị mặc định khi key vắng mặt. Nó không ép kiểu, không validate và không biến query parameter thành một phần của authorization decision.

**Khi dùng.** Dùng cho filter, sort, pagination hoặc signed URL khi contract chỉ cho phép tham số trên URL. Nếu field có thể đến từ body hoặc query theo cùng tên, dùng accessor riêng và reject ambiguity thay vì dùng `input()` một cách ngầm định.

> [!NOTE]
> Test key absent, query có giá trị rỗng, body có cùng key và query bị sửa sau khi ký URL. `query()` giữ đúng nguồn dữ liệu nhưng không chứng minh giá trị đã được ký, hợp lệ hoặc caller có quyền dùng nó.

| API | Object | Giá trị/hiệu ứng | Dùng khi và lưu ý |
| --- | --- | --- | --- |
| `$request->validate($rules)` | `Request` | Validated array; lỗi redirect hoặc JSON 422 theo request | Endpoint nhỏ; không lấy `$request->all()` làm persistence payload |
| `$request->validated()` | `FormRequest` hoặc validator | Mảng dữ liệu đã validate | Dùng cho use case; kiểm tra rules có bao hết nested fields cần thiết |
| `$request->safe()` | `FormRequest` hoặc validator | `ValidatedInput` với `only`, `except`, `all` | Chọn allowlist field rõ ràng trước mass assignment |
| `Validator::make($data, $rules)` | Facade/factory | Validator có thể kiểm tra thủ công | Luồng cần nhiều bước, custom response hoặc validation ngoài HTTP |
| `$validator->fails()` / `passes()` | Validator | Boolean; có thể đọc errors | Chỉ kiểm tra kết quả, không phải authorization |
| `$validator->validated()` | Validator | Mảng đã qua rules | Gọi sau khi validation thành công; failure path đọc errors |
| `$validator->after($callback)` | Validator | Đăng ký kiểm tra hậu kỳ | Dùng cho invariant liên-field cần tổng hợp; tránh nhét truy vấn/side effect nặng |
| `$request->boolean($key)` | Request | Boolean đã parse | An toàn hơn `(bool) 'false'`, nhưng field vẫn cần rule/allowlist |
| `$request->enum($key, $enum)` | Request | Enum case hoặc `null` | Chuyển scalar sang backed enum; validate required/allowed trước |
| `$request->query($key)` | Request | Giá trị query string | Khi chỉ chấp nhận query parameter; khác `input()` gồm request input nguồn khác |
| `$request->only([...])` | Request | Các field được yêu cầu từ input | Chỉ lọc tên field, không chứng minh chúng hợp lệ |
| `$request->integer/float/string/boolean($key, strict: true)` | Request | Giá trị ép kiểu có default | `strict` không thay validation; default có thể che input sai nếu dùng cho quyết định quan trọng |
| `$request->date($key, $format, $timezone)` / `interval()` | Request | Carbon / CarbonInterval hoặc `null` | Validate trước; input hiện diện nhưng sai format có thể ném `InvalidArgumentException` |
| `$request->uuid()` / `ulid()` / `enum()` / `enums()` | Request | Value object / enum hoặc `null` | Validate required/allowed trước khi dựa vào kết quả |
| `$request->collect($key)` | Request | Collection từ input | Không làm payload hợp lệ; validate shape/keys trước khi transform |

Chọn đúng input bag theo contract: `input()` bao gồm payload và query string, `query()` chỉ đọc query, còn `post()` đọc request payload. Với field có ảnh hưởng quyền/giá/đích xử lý, đừng để client chuyển cùng giá trị giữa query và body ngoài ý muốn; validate đúng nguồn và không dùng dynamic property khi route parameter có cùng tên.

## Khi dùng

Dùng cho filter, sort, pagination hoặc signed URL khi contract chỉ cho phép tham số trên URL. Nếu field có thể đến từ body hoặc query theo cùng tên, dùng accessor riêng và reject ambiguity thay vì dùng `input()` một cách ngầm định.

## Khi không dùng

| API | Object | Giá trị/hiệu ứng | Dùng khi và lưu ý | | --- | --- | --- | --- | | `$request->validate($rules)` | `Request` | Validated array; lỗi redirect hoặc JSON 422 theo request | Endpoint nhỏ; không lấy `$request->all()` làm persistence payload | | `$request->validated()` | `FormRequest` hoặc validator | Mảng dữ liệu đã validate | Dùng cho use case; kiểm tra rules có bao hết nested fields cần thiết | | `$request->safe()` | `FormRequest` hoặc validator | `ValidatedInput` với `only`, `except`, `all` | Chọn allowlist field rõ ràng trước mass assignment | | `Validator::make($data, $rules)` | Facade/factory | Validator có thể kiểm tra thủ công | Luồng cần nhiều bước, custom response hoặc validation ngoài HTTP | | `$validator->fails()` / `passes()` | Validator | Boolean; có thể đọc errors | Chỉ kiểm tra kết quả, không phải authorization | | `$validator->validated()` | Validator | Mảng đã qua rules | Gọi sau khi validation thành công; failure path đọc errors | | `$validator->after($callback)` | Validator | Đăng ký kiểm tra hậu kỳ | Dùng cho invariant liên-field cần tổng hợp; tránh nhét truy vấn/side effect nặng | | `$request->boolean($key)` | Request | Boolean đã parse | An toàn hơn `(bool) 'false'`, nhưng field vẫn cần rule/allowlist | | `$request->enum($key, $enum)` | Request | Enum case hoặc `null` | Chuyển scalar sang backed enum; validate required/allowed trước | | `$request->query($key)` | Request | Giá trị query string | Khi chỉ chấp nhận query parameter; khác `input()` gồm request input nguồn khác | | `$request->only([...])` | Request | Các field được yêu cầu từ input | Chỉ lọc tên field, không chứng minh chúng hợp lệ | | `$request->integer/float/string/boolean($key, strict: true)` | Request | Giá trị ép kiểu có default | `strict` không thay validation; default có thể che input sai nếu dùng cho quyết định quan trọng | | `$request->date($key, $format, $timezone)` / `interval()` | Request | Carbon / CarbonInterval hoặc `null` | Validate trước; input hiện diện nhưng sai format có thể ném `InvalidArgumentException` | | `$request->uuid()` / `ulid()` / `enum()` / `enums()` | Request | Value object / enum hoặc `null` | Validate required/allowed trước khi dựa vào kết quả | | `$request->collect($key)` | Request | Collection từ input | Không làm payload hợp lệ; validate shape/keys trước khi transform | Chọn đúng input bag theo contract: `input()` bao gồm payload và query string, `query()` chỉ đọc query, còn `post()` đọc request payload. Với field có ảnh hưởng quyền/giá/đích xử lý, đừng để client chuyển cùng giá trị giữa query và body ngoài ý muốn; validate đúng nguồn và không dùng dynamic property khi route parameter có cùng tên.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **Luồng quyết định / API cốt lõi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
