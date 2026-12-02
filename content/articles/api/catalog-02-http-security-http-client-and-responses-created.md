---
id: catalog-02-http-security-http-client-and-responses-created
title: created()
summary: "Tra cứu created(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, created]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# created()

## Bản chất

`created()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$wasCreated = $response->created();

// Output: true chỉ khi provider trả HTTP 201 Created.
```

**Bản chất.** `created()` là predicate hẹp cho status 201; nó không kiểm tra response body có resource hay Location header, và không tự ném exception.

**Khi dùng.** Dùng khi provider contract nói rõ create thành công phải là 201. Nếu chấp nhận mọi 2xx, dùng `successful()`; nếu cần 202 async, kiểm tra status riêng.

> [!NOTE]
> `created()` không xác nhận body có `id` hay `Location`. Nếu caller cần định danh resource, assert header/body cụ thể và xử lý trường hợp provider trả 201 nhưng thiếu dữ liệu định vị.

## Khi dùng

Dùng khi provider contract nói rõ create thành công phải là 201. Nếu chấp nhận mọi 2xx, dùng `successful()`; nếu cần 202 async, kiểm tra status riêng.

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
