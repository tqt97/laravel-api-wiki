---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-db-whentransactionrunslongerthan-ms-callback
title: DB::whenTransactionRunsLongerThan($ms, $callback)
summary: "Tra cứu DB::whenTransactionRunsLongerThan($ms, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-whentransactionrunslongerthan-ms-callback]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# DB::whenTransactionRunsLongerThan($ms, $callback)

## Bản chất

`DB::whenTransactionRunsLongerThan($ms, $callback)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Chuyển file giữa disks / Database observability APIs**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::whenTransactionRunsLongerThan(500, function ($connection, $event): void {
    metrics()->increment('db.long_transaction');
});
// Output: telemetry transaction dài; không tự commit/rollback.
```

**Bản chất.** Hook này quan sát transaction duration và nhận connection/event; callback không tự rollback hoặc giải phóng lock.

**Khi dùng.** Dùng để cảnh báo lock/I/O giữ transaction lâu; callback quan sát, không tự rollback.

> [!NOTE]
> Đây là telemetry cho thời gian giữ lock, không phải retry policy. Gắn transaction ID/connection với query span để tìm I/O gây chậm; callback không được gọi provider hoặc tự rollback.

## Khi dùng

Dùng để cảnh báo lock/I/O giữ transaction lâu; callback quan sát, không tự rollback.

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
