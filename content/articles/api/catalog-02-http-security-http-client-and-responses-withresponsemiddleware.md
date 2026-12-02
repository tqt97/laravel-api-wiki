---
id: catalog-02-http-security-http-client-and-responses-withresponsemiddleware
title: withResponseMiddleware()
summary: "Tra cứu withResponseMiddleware(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withresponsemiddleware]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withResponseMiddleware()

## Bản chất

`withResponseMiddleware()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **URI templates và query parameters / Middleware policy theo phạm vi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withRequestMiddleware(function ($request) {
    return $request->withHeader('X-Signature-Version', 'v1');
})->withResponseMiddleware(function ($response) {
    return $response;
})->get($endpoint);
// Output: middleware chỉ áp dụng cho PendingRequest này; request/response tiếp tục đi qua transport và caller nhận Response.
```

**Bản chất.** Hai API gắn middleware Guzzle ở phạm vi một `PendingRequest`: request middleware sửa/quan sát PSR-7 request trước transport, response middleware xử lý response sau transport. Chúng không thay status mapping, retry policy hoặc schema validation.

**Khi dùng.** Dùng cho signing, correlation header hoặc instrumentation riêng một provider/request. Giữ middleware thuần, có thứ tự rõ và không capture token/tenant mutable từ request trước; policy dùng chung mới đưa lên global factory.

> [!NOTE]
> Test middleware chạy đúng một lần trên mỗi attempt và assert behavior khi `retry()` tạo request mới. Không log PSR-7 request/response nguyên bản; body, Authorization và query có thể chứa secret hoặc PII.

## Khi dùng

Dùng cho signing, correlation header hoặc instrumentation riêng một provider/request. Giữ middleware thuần, có thứ tự rõ và không capture token/tenant mutable từ request trước; policy dùng chung mới đưa lên global factory.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **URI templates và query parameters / Middleware policy theo phạm vi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
