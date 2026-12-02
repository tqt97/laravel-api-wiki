---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-connection-isvitess
title: Connection::isVitess()
summary: "Tra cứu Connection::isVitess(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, connection-isvitess]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# Connection::isVitess()

## Bản chất

`Connection::isVitess()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$isVitess = DB::connection()->isVitess();
// Output: bool theo driver connection; không suy ra topology read/write từ giá trị này.
```

**Bản chất.** `isVitess()` chỉ báo capability/driver nhận diện được; không chứng minh consistency, routing hay health của cluster.

**Khi dùng.** Dùng để rẽ nhánh capability đã biết của Vitess; không dùng bool này làm health check hay consistency proof.

> [!NOTE]
> `isVitess()` chỉ trả lời capability/topology flag của connection, không chứng minh database đang healthy hoặc request đã route đúng. Health check phải kiểm tra connection/query contract riêng.

## Khi dùng

Dùng để rẽ nhánh capability đã biết của Vitess; không dùng bool này làm health check hay consistency proof.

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
