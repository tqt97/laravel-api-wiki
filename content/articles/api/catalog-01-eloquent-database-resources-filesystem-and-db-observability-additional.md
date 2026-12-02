---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-additional
title: ->additional([...])
summary: "Tra cứu ->additional([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, additional]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# ->additional([...])

## Bản chất

`->additional([...])` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return (new PostResource($post))->additional([
    'meta' => ['request_id' => $requestId],
]);
// Output: thêm meta ở response resource; không trộn meta vào từng item.
```

**Bản chất.** `additional()` thêm dữ liệu vào response envelope của ResourceResponse; nó không thêm field vào từng item.

**Khi dùng.** Dùng cho metadata cấp response như request id/links; không đưa dữ liệu riêng của từng item vào envelope chung.


| `API` | Đầu vào/yêu cầu | Semantics |
| `---` | --- | --- |
| `new UserResource($model)` | Một model | Chuyển thành response representation do `toArray()` định nghĩa |
| `Resource::collection($models)` | Collection/paginator | Ánh xạ resource cho từng item |
| `$model->toResource()` (Laravel 13) | Model có resource theo convention | Framework dò resource class phù hợp; có thể khai báo override cho convention riêng |
| `$collection->toResourceCollection()` (Laravel 13) | Eloquent collection | Dò resource collection theo convention |
| `$this->whenLoaded('posts')` | Quan hệ đã eager load | Chỉ serialize relation nếu được load; không tạo query ngầm |
| `$this->whenCounted('posts')` | `loadCount('posts')` đã chạy | Chỉ thêm `posts_count` khi count attribute có |
| `$this->whenAggregated(...)` | Aggregate relation đã load | Thêm avg/sum/min/max khi có attribute tương ứng |
| `$this->whenHas('secret')` | Attribute đã được chọn/hydrate | Conditional attribute; không tự kiểm tra quyền truy cập |
| `$this->mergeWhen($condition, [...])` | Condition/array | Merge nhiều field có điều kiện; tránh điều kiện phụ thuộc role khó review |
| `$this->whenPivotLoaded(...)` | Pivot relation loaded | Serialize pivot metadata có điều kiện |
| `->additional([...])` | Resource response | Thêm top-level metadata/links theo response contract |


Nạp quan hệ/count ở query layer theo fields mà API yêu cầu. Không truy cập `$this->comments` trực tiếp trong Resource nếu chưa bảo đảm loaded; có thể tạo N+1. Serializer allowlist giảm accidental exposure nhưng không thay policy: field nào được phép xem có thể phụ thuộc actor/resource.

> [!NOTE]
> Metadata envelope không nên chứa field phụ thuộc từng item; giữ response contract ổn định.

## Khi dùng

Dùng cho metadata cấp response như request id/links; không đưa dữ liệu riêng của từng item vào envelope chung.

## Khi không dùng

| `API` | Đầu vào/yêu cầu | Semantics | | `---` | --- | --- | | `new UserResource($model)` | Một model | Chuyển thành response representation do `toArray()` định nghĩa | | `Resource::collection($models)` | Collection/paginator | Ánh xạ resource cho từng item | | `$model->toResource()` (Laravel 13) | Model có resource theo convention | Framework dò resource class phù hợp; có thể khai báo override cho convention riêng | | `$collection->toResourceCollection()` (Laravel 13) | Eloquent collection | Dò resource collection theo convention | | `$this->whenLoaded('posts')` | Quan hệ đã eager load | Chỉ serialize relation nếu được load; không tạo query ngầm | | `$this->whenCounted('posts')` | `loadCount('posts')` đã chạy | Chỉ thêm `posts_count` khi count attribute có | | `$this->whenAggregated(...)` | Aggregate relation đã load | Thêm avg/sum/min/max khi có attribute tương ứng | | `$this->whenHas('secret')` | Attribute đã được chọn/hydrate | Conditional attribute; không tự kiểm tra quyền truy cập | | `$this->mergeWhen($condition, [...])` | Condition/array | Merge nhiều field có điều kiện; tránh điều kiện phụ thuộc role khó review | | `$this->whenPivotLoaded(...)` | Pivot relation loaded | Serialize pivot metadata có điều kiện | | `->additional([...])` | Resource response | Thêm top-level metadata/links theo response contract | Nạp quan hệ/count ở query layer theo fields mà API yêu cầu. > [!NOTE] > Metadata envelope không nên chứa field phụ thuộc từng item; giữ response contract ổn định.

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
