---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-temporaryurl-path-expiration
title: temporaryUrl($path, $expiration)
summary: "Tra cứu temporaryUrl($path, $expiration): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, temporaryurl-path-expiration]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# temporaryUrl($path, $expiration)

## Bản chất

`temporaryUrl($path, $expiration)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **JSON:API Resources Laravel 13 / Storage facade: upload/download an toàn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$url = Storage::disk('s3')->temporaryUrl($path, now()->addMinutes(5));
// Output: URL có chữ ký và thời hạn; không phải authorization lâu dài.
```

**Bản chất.** `temporaryUrl()` tạo bearer URL có expiry/signature; sau khi cấp URL, quyền sử dụng tồn tại tới khi hết hạn.

**Khi dùng.** URL có thời hạn; quyền truy cập phải nằm ở policy/object key.

> [!WARNING]
> Revoke object hoặc đổi policy sau khi cấp URL không nhất thiết vô hiệu bearer URL đã phát; chọn TTL, indirection hoặc revocation strategy theo sensitivity.

> [!NOTE]
> Signed URL là bearer capability; expiry không thay thế authorization trước khi cấp.

## Khi dùng

URL có thời hạn; quyền truy cập phải nằm ở policy/object key.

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
