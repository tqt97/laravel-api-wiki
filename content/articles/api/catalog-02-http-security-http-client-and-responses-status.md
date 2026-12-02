---
id: catalog-02-http-security-http-client-and-responses-status
title: status()
summary: "Tra cứu status(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, status]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# status()

## Bản chất

`status()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$status = $response->status();
// Output: HTTP status integer, ví dụ 200, 404 hoặc 503.
```

**Bản chất.** `status()` chỉ trả HTTP status integer; không parse body và không tự ném exception cho 4xx/5xx.

**Khi dùng.** Dùng để map status sang lỗi nội bộ hoặc retry policy; không kết luận transaction thành công chỉ từ status.

> [!NOTE]
> Sau `status()`, kiểm tra `Content-Type` và schema bắt buộc trước khi đọc field. Provider có thể trả HTTP 200 với envelope lỗi hoặc HTML proxy; status không phải payload contract.

## Khi dùng

Dùng để map status sang lỗi nội bộ hoặc retry policy; không kết luận transaction thành công chỉ từ status.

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
