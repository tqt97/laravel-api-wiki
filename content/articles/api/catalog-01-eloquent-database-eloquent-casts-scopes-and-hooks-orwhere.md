---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-orwhere
title: orWhere
summary: "Tra cứu orWhere: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, orwhere]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# orWhere

## Bản chất

`orWhere` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Query-time casts / Local scope**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->visibleTo($actor)
    ->where(fn ($query) =>
        $query->where('featured', true)
            ->orWhere('author_id', $actor->id)
    )
    ->get();
// Output: OR được group; predicate tenant/status của scope vẫn áp dụng bên ngoài group.
```

**Bản chất.** `orWhere` không tự biết ranh giới của global/local scope. Nếu không group, nhánh OR có thể nới lỏng điều kiện tenant hoặc trạng thái.

**Khi dùng.** Luôn group OR trong closure và viết test cross-tenant cho cả nhánh true/false.

> [!IMPORTANT]
> Kiểm tra SQL grouping bằng test có nhiều tenant; lỗi này thường trả dữ liệu sai mà happy-path một tenant không phát hiện.

## Khi dùng

Luôn group OR trong closure và viết test cross-tenant cho cả nhánh true/false.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Query-time casts / Local scope**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
