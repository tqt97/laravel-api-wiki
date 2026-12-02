---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-put-path-contents
title: put($path, $contents)
summary: "Tra cứu put($path, $contents): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, put-path-contents]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# put($path, $contents)

## Bản chất

`put($path, $contents)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Storage::disk('private')->put($path, $contents);
// Output: bool hoặc exception tùy throw config; path phải do server kiểm soát.
```

**Bản chất.** `put()` nhận toàn bộ contents từ memory và ghi object; kết quả false/exception phụ thuộc disk config.

**Khi dùng.** Dùng cho payload nhỏ đã ở memory; với file lớn hoặc stream, chuyển sang writeStream để tránh peak memory.

> [!NOTE]
> Upload một payload lớn bằng `put()` phải được đo peak memory; driver không throw nếu `throw` chưa bật có thể trả `false`. Với stream, cần kiểm tra bytes/metadata object sau write.

## Khi dùng

Dùng cho payload nhỏ đã ở memory; với file lớn hoặc stream, chuyển sang writeStream để tránh peak memory.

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
