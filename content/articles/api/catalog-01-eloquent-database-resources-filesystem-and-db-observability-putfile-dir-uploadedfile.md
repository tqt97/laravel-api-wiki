---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-putfile-dir-uploadedfile
title: putFile($dir, $uploadedFile)
summary: "Tra cứu putFile($dir, $uploadedFile): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, putfile-dir-uploadedfile]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# putFile($dir, $uploadedFile)

## Bản chất

`putFile($dir, $uploadedFile)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = Storage::disk('private')->putFile('documents', $uploadedFile);
// Output: path object mới; tên file được disk sinh, không dùng tên client làm identity.
```

**Bản chất.** `putFile()` stream uploaded file và sinh tên object; path trả về là identity lưu trữ, không phải tên client.

**Khi dùng.** Dùng khi muốn framework sinh tên object mới; lưu original name riêng nếu cần hiển thị, không dùng làm path identity.

> [!NOTE]
> Path sinh tự động chỉ là object key, không phải bằng chứng file đã được chấp nhận trong domain. Nếu upload fail hoặc finalize bị retry, test phải chứng minh record domain không trỏ tới object dở dang và path đã ghi được reconcile.

## Khi dùng

Dùng khi muốn framework sinh tên object mới; lưu original name riêng nếu cần hiển thị, không dùng làm path identity.

## Khi không dùng

```php $path = Storage::disk('private')->putFile('documents', $uploadedFile); // Output: path object mới; tên file được disk sinh, không dùng tên client làm identity.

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
