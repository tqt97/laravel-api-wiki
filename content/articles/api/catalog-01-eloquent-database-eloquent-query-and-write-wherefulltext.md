---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherefulltext
title: whereFullText()
summary: "Tra cứu whereFullText(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherefulltext]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereFullText()

## Bản chất

`whereFullText()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$articles = Article::query()
    ->whereFullText(['title', 'body'], 'laravel queues')
    ->get(['id', 'title']);
// Output: row match full-text grammar/index của database; ranking/tokenizer không do Eloquent chuẩn hóa.
```

**Bản chất.** `whereFullText()` chuyển truy vấn sang full-text predicate của grammar/engine. Stop words, stemming, tokenizer, ranking và index requirement vẫn thuộc database.

**Khi dùng.** Dùng khi search cần tokenization/full-text index trong database; dùng `whereLike()` cho pattern đơn giản hoặc Scout/search engine khi cần ranking và scale chuyên biệt.

> [!WARNING]
> Không kiểm thử full-text chỉ bằng fixture một từ. Cần kiểm tra stop word, stemming, Unicode, empty query và query plan trên đúng engine production.

## Khi dùng

Dùng khi search cần tokenization/full-text index trong database; dùng `whereLike()` cho pattern đơn giản hoặc Scout/search engine khi cần ranking và scale chuyên biệt.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
