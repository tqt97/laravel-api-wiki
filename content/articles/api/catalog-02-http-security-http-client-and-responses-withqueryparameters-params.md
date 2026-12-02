---
id: catalog-02-http-security-http-client-and-responses-withqueryparameters-params
title: withQueryParameters($params)
summary: "Tra cứu withQueryParameters($params): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, withqueryparameters-params]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# withQueryParameters($params)

## Bản chất

`withQueryParameters($params)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Middleware, defaults và macro của HTTP factory / URI templates và query parameters**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$response = Http::withUrlParameters([
    'endpoint' => config('services.docs.base_url'),
    'version' => '13.x',
    'topic' => 'http-client',
])->get('{+endpoint}/docs/{version}/{topic}');

$response = Http::withQueryParameters([
    'page' => 2,
    'include' => 'author',
])->get($trustedApiUrl);
// Output: URL template/query được build từ server-controlled endpoint và query parameters được encode theo client contract.
```

**Bản chất.** `withUrlParameters()` thay biến trong URI template; `withQueryParameters()` thêm query string đã encode. Cả hai chỉ xây URL, không authorize resource, không validate host và không ngăn redirect SSRF.

**Khi dùng.** Dùng khi template/parameter contract đã được server định nghĩa và identifier động đã được allowlist. Không nhận scheme/host từ client; với signed URL hoặc tenant/resource identity, lấy giá trị từ server-trusted context.

> [!WARNING]
> Test path traversal, encoded separator, host lạ và redirect sang private IP ở từng hop. URL ban đầu đúng allowlist vẫn không đủ nếu provider có thể trả `Location` tới host hoặc scheme khác.

URI template tuân theo RFC 6570; `{+endpoint}` là reserved expansion nên giữ nhiều ký tự của URI. Không cho input client quyết định scheme/host hoặc mở rộng thành URL tùy ý—đó có thể thành SSRF. Với path/query động, validate type/format và allowlist field; query builder hỗ trợ encode nhưng không quyết định API authorization hay filter policy.

Kiểm tra cả redirect chain: host ban đầu hợp lệ vẫn có thể trả `Location` tới host khác hoặc địa chỉ nội bộ. Với endpoint nhận URL bên ngoài, tắt auto-follow (`withOptions(['allow_redirects' => false])`) hoặc dùng redirect policy kiểm tra lại scheme/host/IP ở từng hop; chỉ allowlist hostname ban đầu là chưa đủ.

## Khi dùng

Dùng khi template/parameter contract đã được server định nghĩa và identifier động đã được allowlist. Không nhận scheme/host từ client; với signed URL hoặc tenant/resource identity, lấy giá trị từ server-trusted context.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Middleware, defaults và macro của HTTP factory / URI templates và query parameters**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
