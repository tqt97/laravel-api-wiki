---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-db-whenqueryingforlongerthan-ms-callback
title: DB::whenQueryingForLongerThan($ms, $callback)
summary: "Tra cứu DB::whenQueryingForLongerThan($ms, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-whenqueryingforlongerthan-ms-callback]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# DB::whenQueryingForLongerThan($ms, $callback)

## Bản chất

`DB::whenQueryingForLongerThan($ms, $callback)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::whenQueryingForLongerThan(500, function (Connection $connection, QueryExecuted $event): void {
    logger()->warning('request db budget exceeded', ['ms' => $event->time]);
});
// Output: callback khi cumulative query time vượt ngưỡng request.
```

**Bản chất.** Hook này so cumulative query time với threshold trong lifecycle connection/request; nó khác cảnh báo một query đơn lẻ.

**Khi dùng.** Dùng để bắt cumulative DB budget của request/job; phân biệt với một query đơn lẻ chậm.

> [!NOTE]
> Cumulative threshold chỉ nói tổng query time đã vượt ngưỡng, không chỉ ra query thủ phạm. Handler phải ghi fingerprint/trace context và kiểm tra query count để phân biệt một query chậm với nhiều query nhỏ.

## Khi dùng

Dùng để bắt cumulative DB budget của request/job; phân biệt với một query đơn lẻ chậm.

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
