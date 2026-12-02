---
id: catalog-02-http-security-http-client-and-responses-boot
title: boot()
summary: "Tra cứu boot(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, boot]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# boot()

## Bản chất

`boot()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Outgoing HTTP: xây `PendingRequest` / Middleware, defaults và macro của HTTP factory**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
// AppServiceProvider::boot()
Http::globalRequestMiddleware(fn ($request) => $request->withHeader(
    'User-Agent', config('app.name').'/'.config('app.version')
));

Http::globalOptions(['allow_redirects' => false]);

Http::macro('billing', fn () => Http::baseUrl(config('services.billing.url'))
    ->acceptJson()
    ->connectTimeout(2)
    ->timeout(5));
// Output: mọi outbound request nhận User-Agent/global options theo policy đã đăng ký trong provider boot.
```

**Bản chất.** `boot()` chạy khi application/provider bootstrap và là nơi đăng ký factory policy hoặc macro bất biến. Nó không phải request boundary; không resolve tenant, token hay thực hiện outbound side effect trong `boot()`.

**Khi dùng.** Dùng `boot()` để đăng ký global middleware/options hoặc macro dùng chung. Policy theo request, credential và idempotency vẫn phải được gắn ở `PendingRequest` hoặc service adapter.

> [!NOTE]
> Test một provider khác sau khi boot để phát hiện middleware/header bị áp nhầm toàn cục. Provider boot chỉ đăng ký cấu hình bất biến; tenant, token và correlation ID phải được gắn theo từng `PendingRequest`, không lưu trong singleton mutable.

## Khi dùng

Dùng `boot()` để đăng ký global middleware/options hoặc macro dùng chung. Policy theo request, credential và idempotency vẫn phải được gắn ở `PendingRequest` hoặc service adapter.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [PendingRequest](./catalog-02-http-security-http-client-and-responses-pendingrequest)
- [Http::baseUrl($url)](./catalog-02-http-security-http-client-and-responses-http-baseurl-url)
- [acceptJson()](./catalog-02-http-security-http-client-and-responses-acceptjson)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/02-http-security/http-client-and-responses.md`.
- Bài nguồn: **HTTP Client và HTTP Response**; context: **Outgoing HTTP: xây `PendingRequest` / Middleware, defaults và macro của HTTP factory**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
