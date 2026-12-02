---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-whenaggregated
title: $this->whenAggregated(...)
summary: "Tra cứu $this->whenAggregated(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, this-whenaggregated]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# $this->whenAggregated(...)

## Bản chất

`$this->whenAggregated(...)` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'comments_avg_score' => $this->whenAggregated('comments', 'score', 'avg'),
];
// Output: field chỉ xuất hiện khi aggregate tương ứng đã được load; Resource không tự chạy query.
```

**Bản chất.** `whenAggregated()` conditionally serialize aggregate attribute do `withAvg`, `withSum`, `withMin` hoặc `withMax` chuẩn bị. Nó không tính lại aggregate tại response boundary.

**Khi dùng.** Dùng khi endpoint có projection aggregate tùy chọn; đặt alias và predicate/tenant filter rõ ở query layer.

> [!NOTE]
> Tên relation, column, function và alias phải khớp nhau. Test payload khi aggregate chưa load để tránh serialize `null` như thể đó là giá trị aggregate thật.

## Khi dùng

Dùng khi endpoint có projection aggregate tùy chọn; đặt alias và predicate/tenant filter rõ ở query layer.

## Khi không dùng

Test payload khi aggregate chưa load để tránh serialize `null` như thể đó là giá trị aggregate thật.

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
