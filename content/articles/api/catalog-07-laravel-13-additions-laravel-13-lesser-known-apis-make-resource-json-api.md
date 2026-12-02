---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-make-resource-json-api
title: make:resource --json-api
summary: "Tra cứu make:resource --json-api: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, make-resource-json-api, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# make:resource --json-api

## Bản chất

`make:resource --json-api` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```shell
php artisan make:resource PostResource --json-api
# Output: tạo scaffold resource JSON:API theo namespace/convention của ứng dụng.
```

**Bản chất.** Flag chọn scaffold JSON:API thay vì resource JSON thông thường. Đây là generator lúc development; nó không tự đăng ký route, policy, filter, include hoặc authorization.

**Khi dùng.** Dùng khi project đã chọn JSON:API document contract và muốn resource mới bắt đầu từ đúng base class. Sau khi generate vẫn phải review type, id, attributes, relationships và versioning.

> [!NOTE]
> Assertion có giá trị là file generated kế thừa đúng base class và response runtime có media type/schema JSON:API. Artisan exit code 0 chỉ chứng minh scaffold được tạo.

## Khi dùng

Dùng khi project đã chọn JSON:API document contract và muốn resource mới bắt đầu từ đúng base class. Sau khi generate vẫn phải review type, id, attributes, relationships và versioning.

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
