---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whencounted-posts
title: $this->whenCounted('posts')
summary: "Tra cứu $this->whenCounted('posts'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, this-whencounted-posts]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# $this->whenCounted('posts')

## Bản chất

`$this->whenCounted('posts')` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => $this->id,
    'posts_count' => $this->whenCounted('posts'),
];
// Output: posts_count chỉ được serialize khi model có attribute posts_count từ loadCount/withCount.
```

**Bản chất.** `whenCounted()` chỉ đưa count attribute vào representation nếu count đã được nạp; nó không chạy aggregate query và không đảm bảo count dùng đúng filter nghiệp vụ.

**Khi dùng.** Dùng khi response contract cho phép field optional theo query projection; dùng `loadCount()`/`withCount()` với predicate rõ ở query layer.

> [!NOTE]
> Assertion phải kiểm tra count có cùng tenant/filter với danh sách relation. Có `posts_count` không đồng nghĩa count đã phản ánh policy hoặc snapshot mới nhất.

## Khi dùng

Dùng khi response contract cho phép field optional theo query projection; dùng `loadCount()`/`withCount()` với predicate rõ ở query layer.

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
