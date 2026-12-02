---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-db-listen-callback
title: DB::listen($callback)
summary: "Tra cứu DB::listen($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-listen-callback]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# DB::listen($callback)

## Bản chất

`DB::listen($callback)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::listen(function (QueryExecuted $event): void {
    metrics()->observe('db.query.ms', $event->time);
});
// Output: mỗi query đã chạy tạo một telemetry sample; không tự bắt query chưa execute.
```

**Bản chất.** `DB::listen()` nhận QueryExecuted sau mỗi query; nó là hook quan sát, không làm query nhanh hơn hay đổi execution plan.

**Khi dùng.** Dùng cho telemetry từng query ở local/staging hoặc sampling production; redact binding trước khi log.

> [!NOTE]
> Không log bindings/raw SQL chứa PII. Production nên fingerprint/sampling và kiểm tra listener chỉ đăng ký một lần trong worker; nếu đăng ký lặp, cùng query có thể tạo nhiều telemetry event.

## Khi dùng

Dùng cho telemetry từng query ở local/staging hoặc sampling production; redact binding trước khi log.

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
