---
id: catalog-02-http-security-validation-and-requests-validate
title: validate()
summary: "Tra cứu validate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, validate]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# validate()

## Bản chất

`validate()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = $request->validate([
    'name' => ['required', 'string', 'max:120'],
]);

// Output: thành công trả array; thất bại ném ValidationException và chọn redirect/JSON.
```

**Bản chất.** `validate()` là shortcut xử lý failure ở HTTP layer. Nó khác `Validator::make()` ở chỗ caller không giữ validator để tự quyết định response.

**Khi dùng.** Dùng cho controller/Form Request đơn giản. Với batch, nhiều bước hoặc error envelope riêng, dùng `Validator::make()` rồi kiểm soát `fails()`/`errors()`.

> [!NOTE]
> `validate()` phù hợp khi redirect/422 mặc định là contract mong muốn. Nếu cần gom nhiều phase, giữ lỗi theo từng batch item hoặc trả envelope riêng, chuyển sang `Validator::make()` để caller tự kiểm soát `fails()`, `errors()` và transaction boundary.

| Rule | Ý nghĩa |
| --- | --- |
| `sometimes` | Chỉ validate field khi field hiện diện trong input |
| `nullable` | Cho phép giá trị `null`; hữu ích khi middleware chuẩn hóa empty string thành null |
| `present` | Field phải có mặt, dù có thể rỗng nếu rule khác cho phép |
| `required` | Field phải hiện diện và không rỗng theo semantics validator |
| `prohibited` | Field không được hiện diện hoặc phải empty theo rule semantics |
| `exclude`, `exclude_if` / `exclude_unless` | Không từ chối request chỉ vì field có mặt; loại field khỏi dữ liệu trả về bởi `validated()`/`validate()` theo điều kiện |
| `prohibited_if` / `prohibited_unless` | Từ chối field nếu xuất hiện trong ngữ cảnh không được phép; dùng để báo payload sai contract |
| `bail` | Dừng các rule còn lại trên field sau lỗi đầu tiên |

Với update patch, `sometimes|nullable` khác `sometimes|required`: omission giữ nguyên dữ liệu; null có thể xóa; empty string thường được `TrimStrings`/`ConvertEmptyStringsToNull` chuẩn hóa. Hãy quyết định semantics riêng cho từng field.

`exclude*` là công cụ định hình validated payload có điều kiện, không phải kiểm soát quyền. Nếu client gửi field như `is_admin` hoặc `tenant_id`, lựa chọn an toàn thường là không khai báo field đó trong rules/persistence allowlist; nếu muốn reject payload chứa field đó thì dùng `prohibited*`.

## Khi dùng

Dùng cho controller/Form Request đơn giản. Với batch, nhiều bước hoặc error envelope riêng, dùng `Validator::make()` rồi kiểm soát `fails()`/`errors()`.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Request](./catalog-02-http-security-validation-and-requests-request)
- [Validator::make($data, $rules)](./catalog-02-http-security-validation-and-requests-validator-make-data-rules)
- [passes()](./catalog-02-http-security-validation-and-requests-passes)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/validation-and-requests.md`.
- Bài nguồn: **Validation, Form Request và dữ liệu đầu vào**; context: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
