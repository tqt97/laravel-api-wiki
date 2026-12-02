---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-model-preventlazyloading
title: Model::preventLazyLoading()
summary: "Tra cứu Model::preventLazyLoading(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-preventlazyloading]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# Model::preventLazyLoading()

## Bản chất

`Model::preventLazyLoading()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Model::preventLazyLoading(! app()->isProduction());
// Output: môi trường dev ném lỗi khi relation bị lazy load; production policy tùy ứng dụng.
```

**Bản chất.** `preventLazyLoading()` biến lazy-load relation thành violation theo policy; nó phát hiện query ngầm chứ không tự eager load.

**Khi dùng.** Dùng ở local/test để biến query ngầm thành lỗi phát hiện được; production nên chọn report/log policy rõ.

> [!NOTE]
> Strictness nên bật ở local/test để biến lazy load thành failure quan sát được. Nếu bật production, handler phải report/log mà không làm hỏng response; query budget vẫn cần test riêng vì strictness không tự eager load.

## Khi dùng

Dùng ở local/test để biến query ngầm thành lỗi phát hiện được; production nên chọn report/log policy rõ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Chuyển file giữa disks / Database observability APIs**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
