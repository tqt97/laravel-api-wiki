---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-jsonapiresource
title: JsonApiResource
summary: "Tra cứu JsonApiResource: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, jsonapiresource, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# JsonApiResource

## Bản chất

`JsonApiResource` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PostResource extends JsonApiResource
{
    public $attributes = ['title', 'created_at'];

    public $relationships = [
        'author' => UserResource::class,
    ];
}
// Output: resource object chỉ công khai attributes/relationships được khai báo.
```

**Bản chất.** `JsonApiResource` là representation layer biến model thành resource object JSON:API. `attributes` và `relationships` là public allowlist; chúng không tự query authorization hoặc policy.

**Khi dùng.** Dùng khi client cần `type`, `id`, attributes và relationship theo JSON:API thay vì mảng model tự do. Tách resource khỏi model để schema public không tự đổi khi database thêm cột.

> [!WARNING]
> `include=author,comments` phải qua allowlist, authorization và eager loading. Relationship không kiểm soát có thể gây N+1, payload phình hoặc lộ dữ liệu; resource không tự authorize field.

## Khi dùng

Dùng khi client cần `type`, `id`, attributes và relationship theo JSON:API thay vì mảng model tự do. Tách resource khỏi model để schema public không tự đổi khi database thêm cột.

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
