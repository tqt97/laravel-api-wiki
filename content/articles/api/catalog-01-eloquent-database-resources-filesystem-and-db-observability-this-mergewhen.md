---
id: catalog-01-eloquent-database-resources-filesystem-and-db-observability-this-mergewhen
title: $this->mergeWhen()
summary: "Tra cứu $this->mergeWhen(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/resources-filesystem-and-db-observability.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, this-mergewhen]
related: [catalog-01-eloquent-database-resources-filesystem-and-db-observability-new-userresource-model, catalog-01-eloquent-database-resources-filesystem-and-db-observability-toarray, catalog-01-eloquent-database-resources-filesystem-and-db-observability-resource-collection-models]
updated: 2026-12-02
---
# $this->mergeWhen()

## Bản chất

`$this->mergeWhen()` là API được tách riêng từ bài **Resource, Filesystem và chẩn đoán truy vấn**. Context nguồn: **Bảng tổng quan API / API Resource và điều kiện đưa field vào response**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
return [
    'id' => $this->id,
    'secret' => $this->whenHas('secret'),
    ...$this->mergeWhen($request->user()->can('view-secret'), ['scope' => 'private']),
];
// Output: attribute/field chỉ xuất hiện theo state đã hydrate và condition; không API nào tự authorize model.
```

**Bản chất.** `whenHas()` kiểm tra attribute đã tồn tại trong resource/model projection; `mergeWhen()` merge một map field khi condition đúng. Cả hai chỉ điều khiển representation, không fetch field, sanitize value hay thay policy.

**Khi dùng.** Dùng cho response contract có field optional; thực hiện authorization trước, và tránh condition tạo khác biệt khó cache giữa các actor nếu response dùng shared cache.

> [!WARNING]
> `whenHas('secret')` chỉ chứng minh attribute đã được select/hydrate, không chứng minh actor được phép xem. `mergeWhen()` cũng không sanitize HTML/URL hoặc che PII.

## Khi dùng

Dùng cho response contract có field optional; thực hiện authorization trước, và tránh condition tạo khác biệt khó cache giữa các actor nếu response dùng shared cache.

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
