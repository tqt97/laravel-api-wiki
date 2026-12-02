---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-model-withoutevents
title: Model::withoutEvents(...)
summary: "Tra cứu Model::withoutEvents(...): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-withoutevents]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# Model::withoutEvents(...)

## Bản chất

`Model::withoutEvents(...)` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = Model::withoutEvents(fn () => User::create($attributes));
// Output: callback chạy và model được lưu; model events trong scope không được phát.
```

**Bản chất.** `withoutEvents()` tắt dispatcher model event trong callback, không rollback, không khóa transaction và không bypass mass-assignment.

**Khi dùng.** Dùng cho repair/import đã có audit hoặc index sync riêng; không dùng trong request thông thường để né observer.

> [!NOTE]
> `withoutEvents()` tắt cả observer side effect trong callback; nếu audit, search hoặc cache phụ thuộc event, phải chạy cơ chế bù hoặc ghi rõ đây là repair path.

## Khi dùng

Dùng cho repair/import đã có audit hoặc index sync riêng; không dùng trong request thông thường để né observer.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
