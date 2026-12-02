---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model
title: new UserResource($model)
summary: "Tra cứu new UserResource($model): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, new-userresource-model]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models, catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts]
updated: 2026-12-02
---
# new UserResource($model)

## Bản chất

`new UserResource($model)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return new PostResource($post);
// Output: resource wrapper; JSON chưa được serialize cho tới response boundary.
```

**Bản chất.** Constructor chỉ bọc model vào Resource; serialization thật xảy ra khi response được resolve, còn policy/relation preload thuộc caller.

**Khi dùng.** Dùng ở response boundary sau authorization; wrapper chưa serialize và không tự bảo đảm relation đã loaded.

> [!NOTE]
> Resource wrapper không chạy policy và không preload relation; hai trách nhiệm đó phải nằm ở caller.

## Khi dùng

Dùng ở response boundary sau authorization; wrapper chưa serialize và không tự bảo đảm relation đã loaded.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)
- [$this->whenLoaded('posts')](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
