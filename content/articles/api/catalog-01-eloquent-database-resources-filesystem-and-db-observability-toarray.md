---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray
title: toArray()
summary: "Tra cứu toArray(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, toarray]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models, catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts]
updated: 2026-12-02
---
# toArray()

## Bản chất

`toArray()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
final class PostResource extends JsonResource {
    public function toArray(Request $request): array {
        return ['id' => (string) $this->id, 'title' => $this->title];
    }
}
// Output: associative array làm payload; điều kiện relation phải dùng whenLoaded().
```

**Bản chất.** `toArray()` định nghĩa representation cho một resource; truy cập relation trực tiếp trong đây có thể tạo query ngầm.

**Khi dùng.** Dùng để định nghĩa allowlist payload; chỉ gọi whenLoaded/whenCounted cho dữ liệu đã preload và đã qua policy.

> [!NOTE]
> Không truy cập relation trực tiếp nếu chưa `whenLoaded()`; serializer có thể âm thầm phát sinh N+1.

## Khi dùng

Dùng để định nghĩa allowlist payload; chỉ gọi whenLoaded/whenCounted cho dữ liệu đã preload và đã qua policy.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [new UserResource($model)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model)
- [Resource::collection($models)](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models)
- [$this->whenLoaded('posts')](./catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenloaded-posts)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md`.
- Bài nguồn: **Resource, Filesystem và chẩn đoán truy vấn**; context: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
