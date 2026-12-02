---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-jsonapiresource-maxrelationshipdepth
title: JsonApiResource::maxRelationshipDepth()
summary: "Tra cứu JsonApiResource::maxRelationshipDepth(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, jsonapiresource-maxrelationshipdepth, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# JsonApiResource::maxRelationshipDepth()

## Bản chất

`JsonApiResource::maxRelationshipDepth()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
JsonApiResource::maxRelationshipDepth(3);
// Output: include relationship sâu hơn 3 cấp bị từ chối theo depth policy.
```

**Bản chất.** API đặt trần traversal cho relationship include lồng nhau. Đây là guard cho graph depth và payload/query budget, không phải query timeout hay authorization.

**Khi dùng.** Đặt giới hạn theo payload budget và graph domain trước khi mở include cho client. Parse, allowlist, authorize và eager-load relationship sau khi biết include hợp lệ.

> [!IMPORTANT]
> Negative case phải gửi include vượt depth và relationship không allowlist. Expected result là lỗi contract rõ ràng, không âm thầm serialize toàn graph; depth limit không thay policy hoặc giới hạn số record.

## Khi dùng

Đặt giới hạn theo payload budget và graph domain trước khi mở include cho client. Parse, allowlist, authorize và eager-load relationship sau khi biết include hợp lệ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [model()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model)
- [modelOrFail()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail)
- [models()](./catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md`.
- Bài nguồn: **Các API Laravel 13 ít được chú ý**; context: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
