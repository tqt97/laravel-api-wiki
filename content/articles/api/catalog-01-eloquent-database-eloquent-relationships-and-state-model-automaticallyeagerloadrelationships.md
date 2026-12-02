---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-model-automaticallyeagerloadrelationships
title: Model::automaticallyEagerLoadRelationships()
summary: "Tra cứu Model::automaticallyEagerLoadRelationships(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-automaticallyeagerloadrelationships]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# Model::automaticallyEagerLoadRelationships()

## Bản chất

`Model::automaticallyEagerLoadRelationships()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
User::automaticallyEagerLoadRelationships();
$users = User::query()->where('active', true)->get();
// Output: collection/model behavior tự động eager load relation khi được truy cập theo cấu hình toàn cục của model.
```

**Bản chất.** `Model::automaticallyEagerLoadRelationships()` bật automatic eager loading ở phạm vi model lifecycle rộng hơn việc opt-in trên một collection. Call site sau đó không còn thể hiện đầy đủ query graph.

**Khi dùng.** Chỉ bật sau khi đo workload và chấp nhận query shape động; với API contract ổn định, khai báo `with()` tại query boundary thường dễ kiểm soát hơn.

> [!WARNING]
> Đây là behavior có phạm vi rộng: một serializer mới có thể làm thay đổi số query mà không đổi query ban đầu. Ghi nhận query budget theo endpoint trước khi bật global behavior.

## Khi dùng

Chỉ bật sau khi đo workload và chấp nhận query shape động; với API contract ổn định, khai báo `with()` tại query boundary thường dễ kiểm soát hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
