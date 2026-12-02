---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-chaperone
title: chaperone()
summary: "Tra cứu chaperone(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, chaperone]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# chaperone()

## Bản chất

`chaperone()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function comments(): HasMany
{
    return $this->hasMany(Comment::class)->chaperone();
}

$posts = Post::with('comments')->get();
// Output: comments đã loaded và mỗi comment có parent chaperone khi truy cập inverse relation.
```

**Bản chất.** `chaperone()` gắn parent đã có vào child trong quá trình eager loading, nhờ đó truy cập inverse relation không phát sinh query cho từng child. Nó không preload toàn bộ graph.

**Khi dùng.** Dùng khi vòng lặp đi child → parent sau khi đã load parent → children; vẫn giới hạn columns và kích thước graph.

> [!WARNING]
> `chaperone()` không chữa mọi N+1 ngoài inverse relation tương ứng; đo query count với serializer thật.

## Khi dùng

Dùng khi vòng lặp đi child → parent sau khi đã load parent → children; vẫn giới hạn columns và kích thước graph.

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
