---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-withattributes
title: withAttributes
summary: "Tra cứu withAttributes: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withattributes]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# withAttributes

## Bản chất

`withAttributes` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Soft delete / `withAttributes`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
public function drafts(): HasMany
{
    return $this->hasMany(Post::class)
        ->withAttributes(['status' => 'draft']);
}

$draft = $user->drafts()->create(['title' => 'Bản nháp']);
// Output: relation lọc status=draft và model mới nhận status=draft khi tạo.
```

**Bản chất.** `withAttributes` vừa thêm điều kiện query relation vừa dùng attributes đó làm default khi tạo qua relation; nó khác `where` chỉ lọc.

**Khi dùng.** Dùng cho relation có invariant mặc định như draft; không dùng khi filter không nên ảnh hưởng payload tạo.

> [!NOTE]
> `withAttributes` không phải authorization. Tenant/status nhạy cảm vẫn phải được đặt ở server-side use case.

## Khi dùng

Dùng cho relation có invariant mặc định như draft; không dùng khi filter không nên ảnh hưởng payload tạo.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Soft delete / `withAttributes`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
