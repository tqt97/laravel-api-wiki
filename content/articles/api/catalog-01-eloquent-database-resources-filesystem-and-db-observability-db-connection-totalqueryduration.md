---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-db-connection-totalqueryduration
title: DB::connection()->totalQueryDuration()
summary: "Tra cứu DB::connection()->totalQueryDuration(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-connection-totalqueryduration]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# DB::connection()->totalQueryDuration()

## Bản chất

`DB::connection()->totalQueryDuration()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$start = DB::connection()->totalQueryDuration();
User::query()->count();
$duration = DB::connection()->totalQueryDuration() - $start;
// Output: duration cộng dồn của query trên connection trong lifecycle hiện tại.
```

**Bản chất.** `totalQueryDuration()` là counter cộng dồn trên connection; cần lấy delta đúng lifecycle để không trộn nhiều request/worker.

**Khi dùng.** Dùng để tạo delta trong cùng lifecycle request/job; reset counter không đồng nghĩa reset database latency.

> [!NOTE]
> `totalQueryDuration()` là counter cumulative của connection. Với worker lâu sống, lấy giá trị đầu/cuối của từng job để tính delta; không gắn trực tiếp counter tổng vào latency của một request.

## Khi dùng

Dùng để tạo delta trong cùng lifecycle request/job; reset counter không đồng nghĩa reset database latency.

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
