---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-createorrestore
title: createOrRestore()
summary: "Tra cứu createOrRestore(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, createorrestore]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# createOrRestore()

## Bản chất

`createOrRestore()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$member = Member::query()->createOrRestore(
    ['account_id' => $accountId, 'email' => $email],
    ['name' => $name],
);
// Output: thử insert trước; unique conflict mới tìm và restore row soft-deleted phù hợp.
```

**Bản chất.** `createOrRestore()` ưu tiên create-first rồi xử lý unique conflict bằng cách tìm/restore row đã xóa mềm; conflict từ constraint khác không được coi là duplicate hợp lệ.

**Khi dùng.** Dùng khi concurrent insert là đường bình thường và database có unique index đúng business key.

> [!WARNING]
> Nếu conflict đến từ unique index khác hoặc scope che row cũ, fallback restore có thể không tìm được canonical record; log/propagate lỗi thay vì nuốt mọi `QueryException`.

## Khi dùng

Dùng khi concurrent insert là đường bình thường và database có unique index đúng business key.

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
