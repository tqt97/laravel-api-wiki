---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-putfileas-dir-file-name
title: putFileAs($dir, $file, $name)
summary: "Tra cứu putFileAs($dir, $file, $name): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, putfileas-dir-file-name]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# putFileAs($dir, $file, $name)

## Bản chất

`putFileAs($dir, $file, $name)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$path = Storage::disk('private')->putFileAs('documents', $file, $safeName);
// Output: path dùng tên chỉ định; caller phải sanitize/allowlist extension.
```

**Bản chất.** `putFileAs()` vẫn ghi từ UploadedFile nhưng dùng tên caller cung cấp; collision/overwrite phải do policy disk và domain quyết định.

**Khi dùng.** Dùng khi storage key cần ổn định để retry không tạo file trùng. Cùng idempotency key phải map tới cùng path hoặc trả conflict rõ; filename user gửi không được quyết định path trực tiếp.

> [!NOTE]
> Tên do caller đưa vào phải sanitize và có collision policy; không dùng original filename làm identity.

## Khi dùng

Dùng khi storage key cần ổn định để retry không tạo file trùng. Cùng idempotency key phải map tới cùng path hoặc trả conflict rõ; filename user gửi không được quyết định path trực tiếp.

## Khi không dùng

> [!NOTE] > Tên do caller đưa vào phải sanitize và có collision policy; không dùng original filename làm identity.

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
