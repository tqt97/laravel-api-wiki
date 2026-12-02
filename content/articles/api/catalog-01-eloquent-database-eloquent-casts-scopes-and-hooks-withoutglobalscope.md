---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-withoutglobalscope
title: withoutGlobalScope
summary: "Tra cứu withoutGlobalScope: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withoutglobalscope]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# withoutGlobalScope

## Bản chất

`withoutGlobalScope` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Local scope / Global scope**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$allTenants = Post::withoutGlobalScope(TenantScope::class)
    ->whereKey($postId)
    ->firstOrFail();
// Output: query bypass TenantScope; caller chịu trách nhiệm authorization và tenant boundary.
```

**Bản chất.** API loại bỏ một global scope được chỉ định khỏi Builder hiện tại. Nó không xóa scope khỏi model và không khôi phục authorization.

**Khi dùng.** Dùng khi chỉ cần bỏ một constraint cụ thể, ví dụ đọc row qua `TenantScope`; giữ các global scope khác còn hiệu lực.

> [!WARNING]
> Đây là escape hatch bảo mật. Không expose tên scope trực tiếp qua request parameter; assertion phải chứng minh tenant/policy được kiểm tra ở lớp use case.

## Khi dùng

Dùng khi chỉ cần bỏ một constraint cụ thể, ví dụ đọc row qua `TenantScope`; giữ các global scope khác còn hiệu lực.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Local scope / Global scope**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
