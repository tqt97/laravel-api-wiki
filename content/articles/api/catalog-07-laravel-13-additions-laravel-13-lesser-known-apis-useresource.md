---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-useresource
title: #[UseResource(...)]
summary: "Tra cứu #[UseResource(...)]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, useresource, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# #[UseResource(...)]

## Bản chất

`#[UseResource(...)]` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
#[UseResource(PostResource::class)]
final class Post extends Model
{
    // Model luôn discover được resource mặc định khi gọi toResource().
}

$resource = $post->toResource();
// Output: discovery chọn PostResource theo mapping attribute; không cần truyền class tại call site.
```

**Bản chất.** `#[UseResource(...)]` gắn mapping model → resource vào metadata của model để `toResource()`/discovery có thể chọn resource mặc định. Attribute này quyết định representation mapping, không authorize model, eager-load relationship hoặc kiểm soát field public.

**Khi dùng.** Dùng khi một model có một representation mặc định ổn định trên toàn application. Nếu cùng model phục vụ admin, public API và internal export với schema khác nhau, truyền resource class tường minh thay vì để discovery che khuất quyết định tại endpoint.

> [!WARNING]
> Khi kiểm tra, mapping attribute phải chọn đúng resource và endpoint vẫn giữ allowlist/authorization riêng; refactor namespace hoặc đổi mapping là thay đổi response contract. Không serialize relationship chỉ vì resource đã được discover thành công.

## Khi dùng

Dùng khi một model có một representation mặc định ổn định trên toàn application. Nếu cùng model phục vụ admin, public API và internal export với schema khác nhau, truyền resource class tường minh thay vì để discovery che khuất quyết định tại endpoint.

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
