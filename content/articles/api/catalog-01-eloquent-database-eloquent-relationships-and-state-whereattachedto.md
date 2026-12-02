---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-whereattachedto
title: whereAttachedTo
summary: "Tra cứu whereAttachedTo: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, whereattachedto]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# whereAttachedTo

## Bản chất

`whereAttachedTo` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Relation method và dynamic property / Truy vấn tồn tại quan hệ và eager load cùng điều kiện**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()->whereAttachedTo($role, 'roles')->get();
// Output: chỉ trả User có liên kết role qua pivot; pivot không được hydrate thành relation.
```

**Bản chất.** `whereAttachedTo()` lọc model qua pivot của quan hệ many-to-many. Nó biểu đạt existence trong pivot thay vì nhận trực tiếp một foreign key trên bảng chính.

**Khi dùng.** Dùng khi cần tìm model đang gắn với một model liên quan; dùng `whereBelongsTo()` cho quan hệ `belongsTo`, không dùng helper này để thay cho `sync` hay kiểm tra quyền.

> [!WARNING]
> Pivot có thể chứa tenant, trạng thái hoặc thời hạn; nếu các cột đó là một phần invariant, thêm predicate pivot tương ứng thay vì coi “attached” là đủ điều kiện.

> [!NOTE]
> Với custom key hoặc nhiều relation cùng loại, truyền tên relation tường minh và test predicate để tránh suy luận nhầm.

## Khi dùng

Dùng khi cần tìm model đang gắn với một model liên quan; dùng `whereBelongsTo()` cho quan hệ `belongsTo`, không dùng helper này để thay cho `sync` hay kiểm tra quyền.

## Khi không dùng

> [!NOTE] > Với custom key hoặc nhiều relation cùng loại, truyền tên relation tường minh và test predicate để tránh suy luận nhầm.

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
