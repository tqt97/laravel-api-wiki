---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-storage-disk-name
title: Storage::disk($name)
summary: "Tra cứu Storage::disk($name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, storage-disk-name]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# Storage::disk($name)

## Bản chất

`Storage::disk($name)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$disk = Storage::disk('private');
// Output: FilesystemAdapter theo disk config; mọi path tiếp theo đi qua disk này.
```

**Bản chất.** `disk()` resolve một FilesystemAdapter theo config; visibility, throw behavior và capability là thuộc tính của disk.

**Khi dùng.** Dùng để cố định adapter trước khi thao tác; không cho client tự chọn disk/path vì đó là boundary credential.

> [!NOTE]
> Disk name chọn adapter và credential phía server; không bind trực tiếp giá trị từ client nếu không muốn request tự chọn storage boundary.

## Khi dùng

Dùng để cố định adapter trước khi thao tác; không cho client tự chọn disk/path vì đó là boundary credential.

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
