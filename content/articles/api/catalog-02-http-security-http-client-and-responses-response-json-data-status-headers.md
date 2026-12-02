---
id: catalog-02-http-security-http-client-and-responses-response-json-data-status-headers
title: response()->json($data, $status, $headers)
summary: "Tra cứu response()->json($data, $status, $headers): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-json-data-status-headers]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->json($data, $status, $headers)

## Bản chất

`response()->json($data, $status, $headers)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->json(
    ['data' => ['id' => $order->getKey()]],
    201,
    ['Location' => route('orders.show', $order)],
);
// Output: JSON body, HTTP 201 và Location header được trả về cùng contract.
```

**Bản chất.** `response()->json()` serialize dữ liệu thành JSON và đặt status/header; nó không tự lọc secret, chọn resource representation hay validate envelope.

**Khi dùng.** Dùng cho JSON API; chọn status theo resource lifecycle và dùng Resource khi serialization có policy/relationship phức tạp.

> [!NOTE]
> Xác định response resource/field allowlist trước khi serialize. `response()->json($model)` có thể bị ảnh hưởng bởi hidden/appended/loaded relationship và vô tình làm public field mới sau một thay đổi model.

## Khi dùng

Dùng cho JSON API; chọn status theo resource lifecycle và dùng Resource khi serialization có policy/relationship phức tạp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Response trả cho client / API cards cho response contract**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
