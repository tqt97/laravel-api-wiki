---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenpivotloaded
title: $this->whenPivotLoaded(...)
summary: "Tra cứu $this->whenPivotLoaded(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, this-whenpivotloaded]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# $this->whenPivotLoaded(...)

## Bản chất

`$this->whenPivotLoaded(...)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => $this->id,
    'role' => $this->whenPivotLoaded('team_user', fn () => $this->pivot->role),
];
// Output: role chỉ xuất hiện khi pivot team_user đã được load; Resource không tự query pivot.
```

**Bản chất.** `whenPivotLoaded()` conditionally serialize pivot metadata nếu pivot accessor/table đã có trên model. Nó không eager load pivot, validate field hoặc authorize quan hệ.

**Khi dùng.** Dùng cho resource dùng chung giữa endpoint có/không có pivot; preload bằng `withPivot()` và kiểm tra policy ở query/use-case layer.

> [!WARNING]
> Tên pivot/accessor phải khớp relation thực tế. Pivot có thể chứa tenant, role hoặc secret metadata; “đã loaded” không đồng nghĩa actor được xem.

## Khi dùng

Dùng cho resource dùng chung giữa endpoint có/không có pivot; preload bằng `withPivot()` và kiểm tra policy ở query/use-case layer.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [toArray()](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
