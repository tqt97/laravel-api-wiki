---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-loadcount-posts
title: loadCount('posts')
summary: "Tra cứu loadCount('posts'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, loadcount-posts]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# loadCount('posts')

## Bản chất

`loadCount('posts')` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->loadCount('posts');
// Output: $user->posts_count là scalar; relation posts chưa được hydrate.
```

**Bản chất.** `loadCount()` chạy aggregate cho model/collection đã có và thêm attribute count; nó không hydrate relation collection.

**Khi dùng.** Dùng khi response cần count nhưng không cần payload relation; preload cùng query list để tránh query per item.

> [!NOTE]
> `loadCount('posts')` tự chạy aggregate và thêm `posts_count`; nếu dùng alias hoặc gọi trên collection rỗng, hãy assert đúng tên attribute và query count thay vì kiểm tra `$user->posts`.

## Khi dùng

Dùng khi response cần count nhưng không cần payload relation; preload cùng query list để tránh query per item.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
