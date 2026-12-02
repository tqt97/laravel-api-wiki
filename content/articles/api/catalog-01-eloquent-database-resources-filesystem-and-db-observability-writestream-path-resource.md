---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-writestream-path-resource
title: writeStream($path, $resource)
summary: "Tra cứu writeStream($path, $resource): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, writestream-path-resource]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# writeStream($path, $resource)

## Bản chất

`writeStream($path, $resource)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$ok = Storage::disk('private')->writeStream($path, $resource);
// Output: bool; resource phải ở vị trí đọc được và cần rewind nếu đã bị consume.
```

**Bản chất.** `writeStream()` chuyển bytes từ resource tới adapter mà không cần materialize toàn bộ; stream position và retry thuộc caller.

**Khi dùng.** Dùng cho payload lớn; giữ resource ở read position đúng và đóng nó sau khi adapter hoàn tất.

> [!NOTE]
> Rewind/position của input resource quyết định bytes được ghi; retry cần source có thể đọc lại.

## Khi dùng

Dùng cho payload lớn; giữ resource ở read position đúng và đóng nó sau khi adapter hoàn tất.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
