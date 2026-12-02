---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-wheredoesnthavemorph
title: whereDoesntHaveMorph()
summary: "Tra cứu whereDoesntHaveMorph(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wheredoesnthavemorph]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# whereDoesntHaveMorph()

## Bản chất

`whereDoesntHaveMorph()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$activities = Activity::query()
    ->whereHasMorph('subject', [Post::class, Video::class], fn ($query) =>
        $query->where('published', true)
    )
    ->get();
// Output: chỉ subject thuộc các morph type allowlist và match predicate.
```

**Bản chất.** Các method morph giới hạn existence query theo một hoặc nhiều concrete morph type. Wildcard `*` có thể cần discovery query thêm type; mỗi type có thể có column/scope khác nhau.

**Khi dùng.** Dùng khi type đến từ allowlist domain; dùng type cụ thể nếu authorization hoặc query plan khác nhau theo từng morph model.

> [!IMPORTANT]
> Không nhận morph type tùy ý từ request. Test type không hỗ trợ, wildcard và tenant predicate ở từng concrete table; morph filter không tự authorize subject.

## Khi dùng

Dùng khi type đến từ allowlist domain; dùng type cụ thể nếu authorization hoặc query plan khác nhau theo từng morph model.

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
