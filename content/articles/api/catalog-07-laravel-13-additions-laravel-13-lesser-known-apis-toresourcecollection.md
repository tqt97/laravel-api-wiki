---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-toresourcecollection
title: toResourceCollection()
summary: "Tra cứu toResourceCollection(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, toresourcecollection, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# toResourceCollection()

## Bản chất

`toResourceCollection()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$resources = Post::query()
    ->latest()
    ->paginate()
    ->toResourceCollection(PostResource::class);
// Output: resource collection giữ items của paginator và metadata/links phân trang.
```

**Bản chất.** `toResourceCollection()` serialize collection hoặc paginator bằng resource class. Nó giữ semantics collection; không nên thay bằng map thủ công nếu endpoint cần pagination links/meta.

**Khi dùng.** Dùng cho list response có representation contract thống nhất. Eager-load relation trước khi serialize và giới hạn include theo request; resource collection không chữa N+1.

> [!WARNING]
> Đo query count và payload khi list nhiều item. Pagination không tạo snapshot nhất quán giữa các query; endpoint vẫn cần ordering/cursor phù hợp khi dữ liệu thay đổi.

## Khi dùng

Dùng cho list response có representation contract thống nhất. Eager-load relation trước khi serialize và giới hạn include theo request; resource collection không chữa N+1.

## Khi không dùng

Nó giữ semantics collection; không nên thay bằng map thủ công nếu endpoint cần pagination links/meta.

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
