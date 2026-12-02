---
id: catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-toresource
title: toResource()
summary: "Tra cứu toResource(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Laravel 13
language: PHP
source: Laravel Framework 13.x / api-catalog/07-laravel-13-additions/laravel-13-lesser-known-apis.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, laravel-13-additions, toresource, laravel-13]
related: [catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-model, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-modelorfail, catalog-07-laravel-13-additions-laravel-13-lesser-known-apis-models]
updated: 2026-12-02
---
# toResource()

## Bản chất

`toResource()` là API được tách riêng từ bài **Các API Laravel 13 ít được chú ý**. Context nguồn: **HTTP QUERY và Markdown negotiation / JSON:API resources và discovery**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$resource = $post->toResource(PostResource::class);
// Output: PostResource gắn với một Post; resource object chỉ được serialize khi response được gửi.
```

**Bản chất.** `toResource()` tạo resource cho một model. Class có thể truyền tường minh hoặc discovery theo convention/metadata như `#[UseResource]`; method không tự eager-load quan hệ và không tự authorize model.

**Khi dùng.** Dùng cho single-resource response với mapping model → representation tập trung. Truyền class tường minh ở public boundary nếu một model có nhiều schema hoặc convention không ổn định.

> [!NOTE]
> Test nên assert resource class và field allowlist, sau đó mới assert JSON. Discovery đúng tên không chứng minh policy đã chạy; authorize model trước khi serialize.

## Khi dùng

Dùng cho single-resource response với mapping model → representation tập trung. Truyền class tường minh ở public boundary nếu một model có nhiều schema hoặc convention không ổn định.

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
