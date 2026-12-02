---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-fill
title: fill()
summary: "Tra cứu fill(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, fill]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# fill()

## Bản chất

`fill()` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **`withAttributes` / Mass assignment và strictness**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Model::shouldBeStrict(! app()->isProduction());

$post->fill($request->safe()->only(['title', 'body']));
$post->save();
// Output: chỉ allowlist đã validate được gán; strict mode có thể lộ discarded/missing/lazy attribute.
```

**Bản chất.** `fill()` mass-assign attributes nhưng tôn trọng `$fillable`/`$guarded`; nó không tự validate format, authorization hoặc business invariant.

**Khi dùng.** Dùng với `$request->safe()` hoặc DTO allowlist; sau đó vẫn cần policy/constraint trước khi save.

> [!WARNING]
> Field bị discard có thể làm caller tưởng đã ghi thành công; bật strictness trong test và assertion trên attributes trước khi persist.

## Khi dùng

Dùng với `$request->safe()` hoặc DTO allowlist; sau đó vẫn cần policy/constraint trước khi save.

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
