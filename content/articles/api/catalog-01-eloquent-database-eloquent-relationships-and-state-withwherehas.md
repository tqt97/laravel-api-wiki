---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas
title: withWhereHas()
summary: "Tra cứu withWhereHas(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withwherehas]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing]
updated: 2026-12-02
---
# withWhereHas()

## Bản chất

`withWhereHas()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->withWhereHas('comments', fn ($query) => $query->where('approved', true))
    ->get();
// Output: chỉ Post có comment approved và relation comments cũng chỉ chứa comment approved.
```

**Bản chất.** `withWhereHas()` dùng cùng closure cho existence filter và eager-load constraint, giảm nguy cơ parent được lọc theo một predicate nhưng response trả child theo predicate khác.

**Khi dùng.** Dùng cho endpoint cần cả điều kiện chọn parent và tập child nhất quán; dùng `whereHas()` riêng nếu không cần load child.

> [!IMPORTANT]
> Nếu count/exists dùng closure khác, payload vẫn có thể lệch với relation. Giữ predicate dùng chung hoặc assertion riêng cho relation, count và exists.

## Khi dùng

Dùng cho endpoint cần cả điều kiện chọn parent và tập child nhất quán; dùng `whereHas()` riêng nếu không cần load child.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [loadMissing()](./catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
