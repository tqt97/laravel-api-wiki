---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection
title: AsCollection
summary: "Tra cứu AsCollection: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, ascollection]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection]
updated: 2026-12-02
---
# AsCollection

## Bản chất

`AsCollection` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function casts(): array
{
    return ['tags' => AsCollection::class];
}

$order->tags = collect(['vip', 'priority']);
$order->save();
// Output: tags được serialize thành JSON và hydrate lại thành Collection.
```

**Bản chất.** `AsCollection` chuyển JSON array thành `Collection` khi hydrate và serialize Collection về JSON khi ghi; item bên trong vẫn là scalar/array theo dữ liệu nguồn.

**Khi dùng.** Dùng khi muốn API Collection (`map`, `filter`, `unique`) trên attribute JSON nhưng không cần enum validation cho từng item; dùng `array` nếu boundary cần cấu trúc PHP đơn giản hơn.

> [!NOTE]
> Mutation nested phải được serialize đúng sau `save()`; nếu item có schema/domain invariant, validate từng item trước khi ghi vì `AsCollection` không tự biến payload thành enum/value object.

## Khi dùng

Dùng khi muốn API Collection (`map`, `filter`, `unique`) trên attribute JSON nhưng không cần enum validation cho từng item; dùng `array` nếu boundary cần cấu trúc PHP đơn giản hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsEnumCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Bảng tổng quan API / Attribute casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
