---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas
title: whereHas()
summary: "Tra cứu whereHas(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherehas]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing]
updated: 2026-12-02
---
# whereHas()

## Bản chất

`whereHas()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->whereHas('comments', fn ($query) => $query->where('approved', true))
    ->get();
// Output: chỉ Post có ít nhất một comment approved; comments chưa được eager load.
```

**Bản chất.** `whereHas()` thêm existence predicate trên relation để lọc model cha. Nó không đưa child rows vào object graph và không ngăn consumer lazy load relation sau đó.

**Khi dùng.** Dùng khi chỉ cần lọc parent theo điều kiện child; ghép `with()` hoặc chọn `withWhereHas()` nếu response cũng cần đúng tập child đã lọc.

> [!NOTE]
> Test phải phân biệt “parent được chọn” với “relation đã loaded”. `whereHas()` thành công không chứng minh `$post->comments` sẽ không tạo query mới.

## Khi dùng

Dùng khi chỉ cần lọc parent theo điều kiện child; ghép `with()` hoặc chọn `withWhereHas()` nếu response cũng cần đúng tập child đã lọc.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)
- [loadMissing()](./catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
