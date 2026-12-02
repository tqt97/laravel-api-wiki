---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-olap-callback
title: olap($callback)
summary: "Tra cứu olap($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, olap-callback]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# olap($callback)

## Bản chất

`olap($callback)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$rows = DB::connection('analytics')->olap(function ($query) {
    return $query->from('daily_metrics')->where('day', today());
});
// Output: query chạy qua connection/grammar OLAP được cấu hình; kiểm tra driver trước khi dùng.
```

**Bản chất.** `olap()` chuyển callback qua connection/grammar OLAP đã cấu hình; semantics SQL và transaction khác workload OLTP.

**Khi dùng.** Dùng cho workload analytics trên connection/grammar được cấu hình; không đưa transaction OLTP assumption vào callback.

> [!NOTE]
> `olap()` không bảo đảm parity về grammar, index hoặc transaction semantics với OLTP. Test SQL/timeout riêng trên Vitess/PlanetScale và không đưa query OLAP nặng vào request latency-sensitive.

## Khi dùng

Dùng cho workload analytics trên connection/grammar được cấu hình; không đưa transaction OLTP assumption vào callback.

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
