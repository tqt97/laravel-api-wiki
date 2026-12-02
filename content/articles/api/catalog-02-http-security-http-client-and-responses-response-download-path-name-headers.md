---
id: catalog-02-http-security-http-client-and-responses-response-download-path-name-headers
title: response()->download($path, $name, $headers)
summary: "Tra cứu response()->download($path, $name, $headers): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-download-path-name-headers]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->download($path, $name, $headers)

## Bản chất

`response()->download($path, $name, $headers)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->download(
    $path,
    'orders.csv',
    ['Content-Type' => 'text/csv'],
);
// Output: file được trả như attachment với tên orders.csv.
```

**Bản chất.** `download()` trả file với Content-Disposition attachment; path phải đến từ storage boundary tin cậy và không được ghép trực tiếp từ input.

**Khi dùng.** Dùng khi client cần tải file; authorize trước khi resolve path và canonicalize filename từ dữ liệu server.

> [!NOTE]
> Với path không thuộc allowlist, record khác owner hoặc file vượt giới hạn, request phải bị từ chối trước khi mở stream; không để lỗi filesystem tiết lộ absolute path. Assert `Content-Disposition`, MIME và kích thước cuối cùng thay vì tin filename do client gửi.

## Khi dùng

Dùng khi client cần tải file; authorize trước khi resolve path và canonicalize filename từ dữ liệu server.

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
