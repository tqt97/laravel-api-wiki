---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts
title: $this->whenLoaded('posts')
summary: "Tra cứu $this->whenLoaded('posts'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, this-whenloaded-posts]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# $this->whenLoaded('posts')

## Bản chất

`$this->whenLoaded('posts')` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => $this->id,
    'posts' => PostResource::collection($this->whenLoaded('posts')),
];
// Output: posts chỉ xuất hiện khi relation đã eager load; serializer không tự query relation.
```

**Bản chất.** `whenLoaded()` trả conditional value dựa trên relation đã có trong model loaded relations. Nó bảo vệ serializer khỏi lazy loading, nhưng không preload relation và không authorize dữ liệu.

**Khi dùng.** Dùng trong Resource khi endpoint có nhiều query graph; preload bằng `with()`/`load()` ở query layer rồi mới serialize.

> [!WARNING]
> Nếu quên preload, field có thể bị loại khỏi payload mà không phải exception. Test riêng payload khi relation loaded và chưa loaded để tránh breaking API âm thầm.

## Khi dùng

Dùng trong Resource khi endpoint có nhiều query graph; preload bằng `with()`/`load()` ở query layer rồi mới serialize.

## Khi không dùng

Test riêng payload khi relation loaded và chưa loaded để tránh breaking API âm thầm.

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
