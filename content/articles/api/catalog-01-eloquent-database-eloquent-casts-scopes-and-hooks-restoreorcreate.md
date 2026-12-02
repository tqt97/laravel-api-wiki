---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-restoreorcreate
title: restoreOrCreate()
summary: "Tra cứu restoreOrCreate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, restoreorcreate]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# restoreOrCreate()

## Bản chất

`restoreOrCreate()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Global scope / Soft delete**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$member = Member::query()->restoreOrCreate(
    ['account_id' => $accountId, 'email' => $email],
    ['name' => $name],
);
// Output: row active được tìm hoặc row soft-deleted được restore.

```

**Bản chất.** `restoreOrCreate()` dùng read/restore trước khi tạo row mới theo attributes; nó phụ thuộc soft-delete scope và unique key.

**Khi dùng.** Dùng khi row soft-deleted phải được phục hồi nếu business key đã tồn tại; không coi values là update đầy đủ cho row active.

> [!NOTE]
> Unique index phải bao phủ business key thực tế; nếu soft-deleted row vẫn tham gia uniqueness, kiểm tra partial/index strategy của database.

## Khi dùng

Dùng khi row soft-deleted phải được phục hồi nếu business key đã tồn tại; không coi values là update đầy đủ cho row active.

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
