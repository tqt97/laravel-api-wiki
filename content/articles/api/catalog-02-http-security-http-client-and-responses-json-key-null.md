---
id: catalog-02-http-security-http-client-and-responses-json-key-null
title: json($key = null)
summary: "Tra cứu json($key = null): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, json-key-null]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# json($key = null)

## Bản chất

`json($key = null)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$id = $response->json('data.id');
// Output: đọc nested path hoặc null; schema thiếu field phải được map thành lỗi contract.
```

**Bản chất.** `json()` parse body JSON và có thể lấy nested key; nó không validate type, required field hay content-type theo business schema.

**Khi dùng.** Dùng sau status/content-type check và kết hợp schema validation nếu payload đi vào nghiệp vụ quan trọng.

> [!NOTE]
> `json('data.id')` trả `null` cả khi key thiếu lẫn khi provider gửi JSON `null`. Với field bắt buộc, kiểm tra schema/key existence riêng thay vì biến `null` thành ID mặc định.

## Khi dùng

Dùng sau status/content-type check và kết hợp schema validation nếu payload đi vào nghiệp vụ quan trọng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
