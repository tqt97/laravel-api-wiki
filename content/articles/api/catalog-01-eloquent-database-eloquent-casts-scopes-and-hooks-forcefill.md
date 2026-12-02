---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-forcefill
title: forceFill()
summary: "Tra cứu forceFill(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, forcefill]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# forceFill()

## Bản chất

`forceFill()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **`withAttributes` / Mass assignment và strictness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$post->forceFill(['system_flag' => true])->save();
// Output: field được gán dù bị mass-assignment guard; chỉ server-controlled code được gọi path này.
```

**Bản chất.** `forceFill()` bypass `$fillable`/`$guarded` trong lần gán hiện tại; nó không bypass database constraint hay authorization policy.

**Khi dùng.** Dùng cho field hệ thống trong service nội bộ; không truyền attributes trực tiếp từ request.

> [!WARNING]
> Nếu input client chạm tới `forceFill()`, mass-assignment có thể thành privilege escalation; giữ method trong boundary trusted và test field allowlist.

## Khi dùng

Dùng cho field hệ thống trong service nội bộ; không truyền attributes trực tiếp từ request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **`withAttributes` / Mass assignment và strictness**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
