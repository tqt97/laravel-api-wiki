---
id: catalog-02-http-security-http-client-and-responses-header-name
title: header($name)
summary: "Tra cứu header($name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, header-name]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# header($name)

## Bản chất

`header($name)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$retryAfter = $response->header('Retry-After');
$requestId = $response->header('X-Request-Id');
$allHeaders = $response->headers();
// Output: header() đọc một giá trị; headers() trả toàn bộ header theo dạng map; không tự parse contract.
```

**Bản chất.** `header()` đọc một giá trị header, còn `headers()` trả tập header của response outbound. Cả hai không phân biệt header đáng tin với dữ liệu tùy ý, không parse `Retry-After` thành thời gian và không kiểm tra header có phù hợp status hay không.

**Khi dùng.** Dùng `header()` khi cần một metadata cụ thể như request ID hoặc `Retry-After`; dùng `headers()` để debug/telemetry có allowlist. Sau đó parse/validate theo provider contract, không trả nguyên header map cho client.

> [!NOTE]
> Test header thiếu, nhiều giá trị, format sai và clock/unit khác nhau. Không retry chỉ vì có `Retry-After`; vẫn phải tôn trọng deadline và idempotency policy. Không log toàn bộ `headers()` vì có thể chứa cookie, credential hoặc dữ liệu provider.

## Khi dùng

Dùng `header()` khi cần một metadata cụ thể như request ID hoặc `Retry-After`; dùng `headers()` để debug/telemetry có allowlist. Sau đó parse/validate theo provider contract, không trả nguyên header map cho client.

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
