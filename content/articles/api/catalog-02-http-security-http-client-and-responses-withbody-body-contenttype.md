---
id: catalog-02-http-security-http-client-and-responses-withbody-body-contenttype
title: withBody($body, $contentType)
summary: "Tra cứu withBody($body, $contentType): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withbody-body-contenttype]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withBody($body, $contentType)

## Bản chất

`withBody($body, $contentType)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withBody($xml, 'application/xml')->post($endpoint);
// Output: raw bytes của $xml được gửi với Content-Type application/xml; Laravel không serialize hay validate schema.
```

**Bản chất.** `withBody()` gửi raw body theo content type caller cung cấp; khác `asJson()` ở chỗ caller chịu trách nhiệm encoding, charset, canonicalization và schema của payload.

**Khi dùng.** Dùng cho XML, signed payload hoặc protocol không khớp JSON/form-data. Không nối raw body từ input chưa giới hạn kích thước và không dùng `withBody()` để né validation/schema contract.

> [!NOTE]
> Assert đúng bytes, `Content-Type`/charset và signature input ở fake hoặc sandbox. Payload hợp lệ về cú pháp nhưng sai schema vẫn có thể tạo side effect provider, nên phải map response/failure theo contract riêng.

## Khi dùng

Dùng cho XML, signed payload hoặc protocol không khớp JSON/form-data. Không nối raw body từ input chưa giới hạn kích thước và không dùng `withBody()` để né validation/schema contract.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Bảng tổng quan API / Outgoing HTTP: xây `PendingRequest`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
