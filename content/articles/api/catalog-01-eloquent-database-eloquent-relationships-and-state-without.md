---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-without
title: without()
summary: "Tra cứu without(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, without]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# without()

## Bản chất

`without()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Truy vấn tồn tại quan hệ và eager load cùng điều kiện / Eager loading có điều kiện và morph**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$books = Book::query()->without('author')->get();
// Output: author không được eager load; các relation mặc định khác vẫn giữ nguyên.
```

**Bản chất.** `without()` bỏ relation cụ thể khỏi danh sách `$with` mặc định của Builder; nó không xóa relation đã loaded trên instance.

**Khi dùng.** Dùng để bỏ một eager load mặc định gây tốn query ở một use case; không dùng để né policy hay lazy-loading guard.

> [!NOTE]
> Sau `without('posts')`, relation `posts` không nằm trong eager-load plan nhưng truy cập `$model->posts` vẫn có thể lazy load nếu policy cho phép. Đây không phải cơ chế tắt lazy loading hoặc bỏ authorization.

## Khi dùng

Dùng để bỏ một eager load mặc định gây tốn query ở một use case; không dùng để né policy hay lazy-loading guard.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Truy vấn tồn tại quan hệ và eager load cùng điều kiện / Eager loading có điều kiện và morph**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
