---
id: catalog-02-http-security-http-client-and-responses-response-redirecttoroute
title: response()->redirectToRoute(...)
summary: "Tra cứu response()->redirectToRoute(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / HTTP & Security
language: PHP
source: Laravel Framework 13.x / api-catalog/02-http-security/http-client-and-responses.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, http-security, response-redirecttoroute]
related: [catalog-02-http-security-http-client-and-responses-pendingrequest, catalog-02-http-security-http-client-and-responses-http-baseurl-url, catalog-02-http-security-http-client-and-responses-acceptjson]
updated: 2026-12-02
---
# response()->redirectToRoute(...)

## Bản chất

`response()->redirectToRoute(...)` là API được tách riêng từ bài **HTTP Client và HTTP Response**. Context nguồn: **Response trả cho client / API cards cho response contract**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return response()->redirectToRoute(
    'orders.show',
    ['order' => $order],
);
// Output: response 302 có Location trỏ tới route orders.show.
```

**Bản chất.** `redirectToRoute()` tạo navigation contract bằng route name/parameters; nó không thay authorization và không phải JSON API response.

**Khi dùng.** Dùng cho browser navigation/POST-Redirect-GET; API client thường nên nhận status/location JSON rõ ràng.

> [!NOTE]
> Chỉ redirect tới route/URL đã được server resolve; không phản chiếu `next` URL từ client nếu chưa allowlist.

## Khi dùng

Dùng cho browser navigation/POST-Redirect-GET; API client thường nên nhận status/location JSON rõ ràng.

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
