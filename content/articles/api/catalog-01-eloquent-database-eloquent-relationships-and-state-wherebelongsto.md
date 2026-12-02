---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-wherebelongsto
title: whereBelongsTo
summary: "Tra cứu whereBelongsTo: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherebelongsto]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# whereBelongsTo

## Bản chất

`whereBelongsTo` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$posts = Post::query()->whereBelongsTo($author, 'author')->get();
// Output: chỉ trả Post có foreign key trỏ tới $author; relation chưa được eager load.
```

**Bản chất.** `whereBelongsTo()` suy ra foreign key từ một quan hệ `belongsTo` và thêm predicate vào Builder. Nó không load relation và không kiểm tra policy.

**Khi dùng.** Dùng thay cho hard-code foreign key khi muốn query giữ ngữ nghĩa domain relation; truyền tên relation tường minh nếu model có nhiều relation cùng kiểu.

> [!NOTE]
> Với custom key hoặc nhiều relation cùng loại, assertion phải kiểm tra SQL/predicate dùng đúng relation; helper này chỉ lọc dữ liệu, không authorize resource.

## Khi dùng

Dùng thay cho hard-code foreign key khi muốn query giữ ngữ nghĩa domain relation; truyền tên relation tường minh nếu model có nhiều relation cùng kiểu.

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
