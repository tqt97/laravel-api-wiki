---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-withoutglobalscopes
title: withoutGlobalScopes
summary: "Tra cứu withoutGlobalScopes: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withoutglobalscopes]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# withoutGlobalScopes

## Bản chất

`withoutGlobalScopes` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Local scope / Global scope**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$records = Post::withoutGlobalScopes()
    ->where('status', 'archived')
    ->get();
// Output: mọi global scope của Post bị bỏ trong Builder này; không thay đổi định nghĩa model.
```

**Bản chất.** `withoutGlobalScopes()` tạo query bỏ toàn bộ global scope; biến thể nhận danh sách scope cho phép bỏ một tập scope cụ thể. Đây là khác biệt về phạm vi bypass, không chỉ là alias của `withoutGlobalScope()`.

**Khi dùng.** Chỉ dùng cho maintenance/reconciliation đã authorize khi cần nhìn toàn bộ dữ liệu; nếu chỉ bypass một scope, ưu tiên `withoutGlobalScope()` để giảm blast radius.

> [!WARNING]
> Nếu kết quả đi vào response hoặc bulk write, phải log reason và tenant/policy context; query thành công không chứng minh record được phép lộ ra ngoài.

## Khi dùng

Chỉ dùng cho maintenance/reconciliation đã authorize khi cần nhìn toàn bộ dữ liệu; nếu chỉ bypass một scope, ưu tiên `withoutGlobalScope()` để giảm blast radius.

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
