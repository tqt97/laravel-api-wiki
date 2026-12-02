---
id: catalog-02-http-security-http-client-and-responses-response-withheaders
title: response()->withHeaders([...])
summary: "Tra cứu response()->withHeaders([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-withheaders]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->withHeaders([...])

## Bản chất

`response()->withHeaders([...])` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = response()->json(['data' => $payload])
    ->withHeaders(['Cache-Control' => 'private, no-store'])
    ->withoutHeader('X-Powered-By');
// Output: response có Cache-Control riêng và header X-Powered-By bị loại bỏ trước khi gửi.
```

**Bản chất.** `withHeaders()` merge nhiều header vào response hiện tại; `withoutHeader()` xóa header đã có. Cả hai chỉ thay response của request này, không sửa header ở CDN/proxy hoặc global middleware.

**Khi dùng.** Dùng để hoàn thiện response contract ở boundary cụ thể; policy lặp lại nhiều route nên đặt ở middleware để audit tập trung. Giá trị header phải do server kiểm soát và không chứa CRLF/client input chưa chuẩn hóa.

> [!WARNING]
> Header ở Laravel có thể bị override hoặc thêm lại ở reverse proxy. Test header cuối cùng qua edge, đặc biệt `Cache-Control`, CSP, `Set-Cookie` và CORS; không xem unit response là bằng chứng end-to-end.

## Khi dùng

Dùng để hoàn thiện response contract ở boundary cụ thể; policy lặp lại nhiều route nên đặt ở middleware để audit tập trung. Giá trị header phải do server kiểm soát và không chứa CRLF/client input chưa chuẩn hóa.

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
