---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-withcasts
title: withCasts
summary: "Tra cứu withCasts: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withcasts]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# withCasts

## Bản chất

`withCasts` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Accessor và mutator / Query-time casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$events = Event::query()
    ->select(['id', 'payload_json'])
    ->withCasts(['payload_json' => 'array'])
    ->get();
// Output: payload_json chỉ được cast cho result của query này; model cast cố định không đổi.
```

**Bản chất.** `withCasts` thay cách hydrate expression, alias hoặc legacy column trong query hiện tại. Nó không đổi schema và không tự áp dụng cho write path.

**Khi dùng.** Dùng cho computed select hoặc migration chuyển tiếp; nếu field luôn cần cast, chuẩn hóa ở model hoặc scope có tên.

> [!NOTE]
> Cast chỉ sống trên query hiện tại; cùng column được đọc bằng query khác sẽ trở lại representation của model. Nếu serializer/phần ghi đều cần cast đó, test hai query path và chuyển contract về model cast thay vì phụ thuộc `withCasts()`.

## Khi dùng

Dùng cho computed select hoặc migration chuyển tiếp; nếu field luôn cần cast, chuẩn hóa ở model hoặc scope có tên.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Accessor và mutator / Query-time casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
