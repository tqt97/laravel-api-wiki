---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-afterquery
title: afterQuery
summary: "Tra cứu afterQuery: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, afterquery]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# afterQuery

## Bản chất

`afterQuery` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Mass assignment và strictness / `afterQuery`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()
    ->afterQuery(fn ($posts) =>
        $posts->filter(fn (Post $post) => $post->is_public)
    )
    ->get();
// Output: filter chạy sau database; row private vẫn đã được đọc/hydrate.
```

**Bản chất.** `afterQuery` chạy sau query/hydration trên result path. Nó không thay `where`, count, pagination hoặc invariant cần thực thi trong SQL.

**Khi dùng.** Dùng cho post-processing kỹ thuật dùng lại; không authorize, mutate domain state hoặc query thêm theo từng model trong callback.

> [!WARNING]
> Nếu filter có thể biểu đạt bằng SQL, đặt nó trước terminal query. `afterQuery` có thể làm pagination/count và memory cost sai với kỳ vọng.

## Khi dùng

Dùng cho post-processing kỹ thuật dùng lại; không authorize, mutate domain state hoặc query thêm theo từng model trong callback.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Mass assignment và strictness / `afterQuery`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
