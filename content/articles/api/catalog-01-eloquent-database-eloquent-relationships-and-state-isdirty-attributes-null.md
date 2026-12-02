---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-isdirty-attributes-null
title: isDirty($attributes = null)
summary: "Tra cứu isDirty($attributes = null): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, isdirty-attributes-null]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# isDirty($attributes = null)

## Bản chất

`isDirty($attributes = null)` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->status = 'paid';
$changed = $order->isDirty('status');
// Output: true trước save khi status khác original snapshot; không phải bằng chứng DB đã ghi.
```

**Bản chất.** `isDirty()` so sánh state hiện tại trong memory với original snapshot của model. Nó không query database và không phải optimistic lock.

**Khi dùng.** Dùng để quyết định có cần save hoặc tạo audit payload trước persistence; dùng version/conditional update/lock nếu cần chống lost update giữa request cạnh tranh.

> [!WARNING]
> `true` chỉ nói object PHP đang khác snapshot đã hydrate. Một process khác có thể đã ghi DB; không dùng `isDirty()` làm concurrency guarantee.

## Khi dùng

Dùng để quyết định có cần save hoặc tạo audit payload trước persistence; dùng version/conditional update/lock nếu cần chống lost update giữa request cạnh tranh.

## Khi không dùng

Một process khác có thể đã ghi DB; không dùng `isDirty()` làm concurrency guarantee.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
