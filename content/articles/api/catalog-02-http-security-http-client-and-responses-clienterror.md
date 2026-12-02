---
id: catalog-02-http-security-http-client-and-responses-clienterror
title: clientError()
summary: "Tra cứu clientError(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, clienterror]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# clientError()

## Bản chất

`clientError()` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Phân loại failure trước khi map sang domain / Đọc `Illuminate\Http\Client\Response`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$isClientError = $response->clientError();
// Output: true cho status 4xx; thường không retry nếu lỗi là input/permission.
```

**Bản chất.** `clientError()` nhận diện toàn bộ 4xx, từ 401/403 đến 409/422/429; nó không cho biết lỗi nào retryable hoặc cần refresh credential. Body vẫn phải map theo schema provider.

**Khi dùng.** Dùng để tách 4xx khỏi 5xx; vẫn phân nhánh 401/403/404/409/422/429 vì retry policy khác nhau.

> [!NOTE]
> `clientError()` gom cả auth, not-found, conflict, validation và rate limit nên chưa đủ để chọn domain outcome. Map 401/403/404/409/422/429 riêng; chỉ retry 429 khi có deadline/idempotency policy và không retry validation/authorization lỗi.

## Khi dùng

Dùng để tách 4xx khỏi 5xx; vẫn phân nhánh 401/403/404/409/422/429 vì retry policy khác nhau.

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
