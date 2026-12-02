---
id: catalog-02-http-security-http-client-and-responses-http-macro
title: Http::macro()
summary: "Tra cứu Http::macro(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, http-macro]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# Http::macro()

## Bản chất

`Http::macro()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Outgoing HTTP: xây `PendingRequest` / Middleware, defaults và macro của HTTP factory**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Http::macro('billing', fn () => Http::baseUrl(config('services.billing.url'))
    ->acceptJson()
    ->connectTimeout(2)
    ->timeout(5));

$response = Http::billing()->withToken($token)->get('/accounts/'.$accountId);

// Output: macro tạo PendingRequest mới cho mỗi call; không giữ token mutable trong macro.
```

**Bản chất.** `Http::macro()` gom cấu hình bất biến/lặp lại của một provider thành builder có tên. Nó không phải nơi để giấu retry, idempotency hoặc mapping lỗi nghiệp vụ vì các policy đó cần được review ở call site.

**Khi dùng.** Dùng cho base URL, default headers không nhạy cảm và timeout chung. Không đặt access token, tenant hiện tại hoặc request-specific state vào macro/global factory.

> [!NOTE]
> Macro là global mutable state của HTTP factory: test thứ tự boot, test isolation và behavior khi app reload worker. Macro không được capture tenant/token của request trước; các giá trị đó phải truyền qua `PendingRequest` lúc gọi.

## Khi dùng

Dùng cho base URL, default headers không nhạy cảm và timeout chung. Không đặt access token, tenant hiện tại hoặc request-specific state vào macro/global factory.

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
