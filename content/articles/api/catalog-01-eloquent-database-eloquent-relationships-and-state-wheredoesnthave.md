---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-wheredoesnthave
title: whereDoesntHave()
summary: "Tra cứu whereDoesntHave(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wheredoesnthave]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# whereDoesntHave()

## Bản chất

`whereDoesntHave()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->whereDoesntHave('comments', fn ($query) => $query->where('approved', true))
    ->get();
// Output: chỉ Post không có comment approved; đây là anti-existence query, không phải relation đã loaded.
```

**Bản chất.** `whereDoesntHave()` phủ định existence predicate của relation để lọc parent. `NULL`/soft delete/scope trên relation vẫn ảnh hưởng tập child được xét.

**Khi dùng.** Dùng cho trạng thái “chưa có child thỏa điều kiện”; dùng unique constraint hoặc lock nếu kết quả được dùng để quyết định tạo child cạnh tranh.

> [!WARNING]
> Hai request cùng thấy “doesntHave” có thể cùng insert child. Anti-existence check không thay thế unique index hoặc transaction/lock phù hợp.

## Khi dùng

Dùng cho trạng thái “chưa có child thỏa điều kiện”; dùng unique constraint hoặc lock nếu kết quả được dùng để quyết định tạo child cạnh tranh.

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
