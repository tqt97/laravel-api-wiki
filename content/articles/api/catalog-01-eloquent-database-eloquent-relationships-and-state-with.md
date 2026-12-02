---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-with
title: with()
summary: "Tra cứu with(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, with]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing]
updated: 2026-12-02
---
# with()

## Bản chất

`with()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->with('comments')
    ->get();
// Output: comments được eager load theo batch; parent không bị lọc vì thiếu comment.
```

**Bản chất.** `with()` khai báo relation graph ở Builder và hydrate child sau query parent. Nó giảm N+1 nhưng không thêm existence filter cho parent.

**Khi dùng.** Dùng khi biết trước graph response cần; dùng `withWhereHas()` nếu điều kiện child phải đồng thời quyết định parent và dữ liệu child trả về.

> [!WARNING]
> Eager loading relation không phải authorization. Thêm tenant/policy predicate và giới hạn columns; graph quá rộng có thể làm tăng row và memory ngoài dự kiến.

## Khi dùng

Dùng khi biết trước graph response cần; dùng `withWhereHas()` nếu điều kiện child phải đồng thời quyết định parent và dữ liệu child trả về.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)
- [loadMissing()](./catalog-01-eloquent-database-eloquent-relationships-and-state-loadmissing)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
