---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-scope
title: #[Scope]
summary: "Tra cứu #[Scope]: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, scope]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# #[Scope]

## Bản chất

`#[Scope]` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Query-time casts / Local scope**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;

#[Scope]
protected function visibleTo(Builder $query, User $actor): void
{
    $query->where('tenant_id', $actor->tenant_id)
        ->where('status', 'published');
}

$posts = Post::query()->visibleTo($actor)->latest()->get();
// Output: Builder được compose tenant/status predicate; query chỉ chạy ở get().
```

**Bản chất.** `#[Scope]` đăng ký method compose predicate trên Eloquent Builder. Scope không execute query và không phải authorization.

**Khi dùng.** Dùng cho điều kiện tái sử dụng có input rõ như tenant/status; policy vẫn phải kiểm tra actor ở boundary.

> [!WARNING]
> Scope không tự bảo vệ mọi path. Binding, export và raw query phải áp cùng tenant invariant nếu đó là yêu cầu bảo mật.

## Khi dùng

Dùng cho điều kiện tái sử dụng có input rõ như tenant/status; policy vẫn phải kiểm tra actor ở boundary.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Query-time casts / Local scope**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
