---
id: catalog-02-http-security-validation-and-requests-validated
title: validated()
summary: "Tra cứu validated(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/validation-and-requests.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, validated]
related: [catalog-02-http-security-validation-and-requests-request, catalog-02-http-security-validation-and-requests-validator-make-data-rules, catalog-02-http-security-validation-and-requests-passes]
updated: 2026-12-02
---
# validated()

## Bản chất

`validated()` là API được tách riêng từ bài **Validation, Form Request và dữ liệu đầu vào**. Context nguồn: **API cốt lõi / `sometimes`, `nullable`, `present`, `prohibited`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$payload = $request->validated();
$order = $service->create($payload);

// Output: chỉ các field đi qua rules được đưa vào use case.
```

**Bản chất.** `validated()` trả array các field validator đã chấp nhận. Nó không tự authorize actor, kiểm tra invariant nghiệp vụ hay biến nested input thành domain object.

**Khi dùng.** Dùng làm boundary giữa HTTP và application service; review rules để mọi field được phép ghi đều là allowlist, đặc biệt với nested arrays và update patch.

> [!NOTE]
> Assert chính xác field nào xuất hiện trong `validated()` khi input absent, excluded hoặc prohibited. Payload này chỉ là allowlist từ HTTP; service vẫn phải dựng command có actor/tenant từ server và database vẫn phải xử lý race ở write boundary.

## Khi dùng

Dùng làm boundary giữa HTTP và application service; review rules để mọi field được phép ghi đều là allowlist, đặc biệt với nested arrays và update patch.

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
