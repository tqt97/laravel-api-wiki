---
id: catalog-02-http-security-http-client-and-responses-globalresponsemiddleware
title: globalResponseMiddleware()
summary: "Tra cứu globalResponseMiddleware(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, globalresponsemiddleware]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# globalResponseMiddleware()

## Bản chất

`globalResponseMiddleware()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **URI templates và query parameters / Middleware policy theo phạm vi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use IlluminateSupportFacadesHttp;
use IlluminateSupportStr;

Http::globalRequestMiddleware(function ($request) {
    return $request->withHeader('X-Trace-Id', request()->header('X-Trace-Id', (string) Str::uuid()));
});

Http::globalResponseMiddleware(function ($response) {
    return $response;
});

Http::globalOptions(['allow_redirects' => false]);
// Output: mọi outbound request nhận cùng policy; request-specific token/tenant vẫn phải gắn ở PendingRequest.
```

**Bản chất.** Global middleware/options chạy trên HTTP factory và ảnh hưởng mọi outbound request trong process; middleware request có thể sửa PSR-7 request, response middleware có thể quan sát/biến đổi response. Đây là policy toàn cục, không phải hook riêng cho một provider.

**Khi dùng.** Dùng cho policy bất biến như trace, redirect mặc định hoặc metric chung. Với token, tenant, locale và idempotency key, dùng middleware theo request hoặc adapter riêng; tránh biến global state thành nơi lưu context mutable.

> [!WARNING]
> Test một provider không thuộc feature đang sửa, worker reload và thứ tự middleware. Một global option sai có thể tắt redirect hoặc thay header của OAuth/SDK khác; không coi test của một endpoint là bằng chứng toàn application an toàn.

## Khi dùng

Dùng cho policy bất biến như trace, redirect mặc định hoặc metric chung. Với token, tenant, locale và idempotency key, dùng middleware theo request hoặc adapter riêng; tránh biến global state thành nơi lưu context mutable.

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
