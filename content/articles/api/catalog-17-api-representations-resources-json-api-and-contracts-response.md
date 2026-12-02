---
id: catalog-17-api-representations-resources-json-api-and-contracts-response
title: response()
summary: "Tra cứu response(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / API Representations
language: PHP
source: Laravel Framework 13.x / api-catalog/17-api-representations/resources-json-api-and-contracts.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, api-representations, response]
related: [catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make, catalog-17-api-representations-resources-json-api-and-contracts-resource-collection, catalog-17-api-representations-resources-json-api-and-contracts-toarray]
updated: 2026-12-02
---
# response()

## Bản chất

`response()` là API được tách riêng từ bài **Resources, JSON:API và contract evolution**. Context nguồn: **Conditional fields và relationships / Response envelope và pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return OrderResource::make($order)
    ->response()
    ->setStatusCode(200)
    ->header('ETag', $etag)
    ->header('Vary', 'Accept');

// Output: representation giữ schema resource; transport status/header được đặt ở HTTP response layer.
```

**Bản chất.** `response()` lấy response object để điều chỉnh status, headers và transport metadata. Header/cache semantics không tự thay đổi field schema.

**Khi dùng.** Dùng khi cần ETag, content negotiation, cache scope hoặc status cụ thể. ETag phải đại diện cho đúng representation và authorization/cache scope; `304` không bỏ qua kiểm tra quyền.

> [!WARNING]
> Khi kiểm tra, cùng resource nhưng khác actor hoặc tenant không được dùng chung ETag nếu representation khác nhau. Test phải kiểm tra `Vary`, cache key và status khi `If-None-Match` khớp.

## Khi dùng

Dùng khi cần ETag, content negotiation, cache scope hoặc status cụ thể. ETag phải đại diện cho đúng representation và authorization/cache scope; `304` không bỏ qua kiểm tra quyền.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [JsonResource::make()](./catalog-17-api-representations-resources-json-api-and-contracts-jsonresource-make)
- [Resource::collection()](./catalog-17-api-representations-resources-json-api-and-contracts-resource-collection)
- [toArray()](./catalog-17-api-representations-resources-json-api-and-contracts-toarray)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/17-api-representations/resources-json-api-and-contracts.md`.
- Bài nguồn: **Resources, JSON:API và contract evolution**; context: **Conditional fields và relationships / Response envelope và pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
