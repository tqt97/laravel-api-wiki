---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-restore
title: restore()
summary: "Tra cứu restore(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, restore]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# restore()

## Bản chất

`restore()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$deleted = Post::onlyTrashed()->whereKey($postId)->firstOrFail();
$restored = $deleted->restore();
// Output: deleted_at được đưa về NULL và restore lifecycle/event có thể chạy; bool cho biết persistence result.
```

**Bản chất.** `restore()` chuyển một model soft-deleted về active state; nó không khôi phục object storage hoặc side effect ngoài DB.

**Khi dùng.** Dùng cho workflow restore có policy, audit và conflict handling rõ ràng.

> [!WARNING]
> Restore có thể va vào unique constraint hoặc business state hiện tại; xử lý conflict và rebuild search/cache thay vì coi `true` là toàn bộ workflow đã hoàn tất.

## Khi dùng

Dùng cho workflow restore có policy, audit và conflict handling rõ ràng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Global scope / Soft delete**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
