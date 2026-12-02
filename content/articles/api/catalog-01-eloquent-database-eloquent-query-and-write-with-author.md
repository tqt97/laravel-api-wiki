---
id: catalog-01-eloquent-database-eloquent-query-and-write-with-author
title: with('author')
summary: "Tra cứu with('author'): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, with-author]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# with('author')

## Bản chất

`with('author')` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()->with('author:id,name')->get(['id', 'author_id', 'title']);
// Output: author đã loaded; không query ngầm khi serializer đọc $post->author.
```

**Bản chất.** `with('author')` eager load author ở query boundary; relation được hydrate theo batch và không nên bị giới hạn cột thiếu khóa ghép.

**Khi dùng.** Dùng khi endpoint luôn trả author; giữ author_id và author.id trong projection để hydration không âm thầm thiếu.

> [!NOTE]
> Khi giới hạn cột relation, phải giữ foreign key (`author_id`) trong model cha và primary key (`id`) của relation để Eloquent ghép đúng.

## Khi dùng

Dùng khi endpoint luôn trả author; giữ author_id và author.id trong projection để hydration không âm thầm thiếu.

## Khi không dùng

``` **Bản chất.** `with('author')` eager load author ở query boundary; relation được hydrate theo batch và không nên bị giới hạn cột thiếu khóa ghép.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Scalar `OrFail` và callback fallback / Eager loading và quan hệ**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
