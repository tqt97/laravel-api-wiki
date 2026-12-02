---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models
title: Resource::collection($models)
summary: "Tra cứu Resource::collection($models): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, resource-collection-models]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts]
updated: 2026-12-02
---
# Resource::collection($models)

## Bản chất

`Resource::collection($models)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return PostResource::collection(Post::query()->latest()->get());
// Output: AnonymousResourceCollection giữ collection model và resource mapping.
```

**Bản chất.** `Resource::collection()` tạo resource collection wrapper và map từng item; metadata pagination đến từ paginator, không từ model.

**Khi dùng.** Dùng để map một tập model cùng resource contract; preload relation/count trước khi tạo collection.

> [!NOTE]
> Resource collection có thể giữ links/meta của paginator nhưng mỗi item vẫn phải qua allowlist và policy riêng. Test response với item không được phép xem để chứng minh wrapper không tự authorize.

## Khi dùng

Dùng để map một tập model cùng resource contract; preload relation/count trước khi tạo collection.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [$this->whenLoaded('posts')](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
