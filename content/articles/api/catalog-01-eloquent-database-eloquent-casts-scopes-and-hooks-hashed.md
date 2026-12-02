---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-hashed
title: hashed
summary: "Tra cứu hashed: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, hashed]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# hashed

## Bản chất

`hashed` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function casts(): array
{
    return ['invite_code' => 'hashed'];
}

$user->invite_code = 'one-time-code';
$user->save();
// Output: database lưu hash; đọc lại không thể khôi phục invite_code plaintext.
```

**Bản chất.** `hashed` là chuyển đổi một chiều khi ghi. Nó phù hợp với giá trị chỉ cần verify, không phù hợp với secret cần gửi lại hoặc decrypt.

**Khi dùng.** Dùng cho one-way secret; dùng `Hash` cho password và `Crypt`/encrypted cast cho dữ liệu cần khôi phục.

> [!WARNING]
> Không dùng `hashed` cho token OAuth, API key hoặc dữ liệu cần gửi lại provider.

## Khi dùng

Dùng cho one-way secret; dùng `Hash` cho password và `Crypt`/encrypted cast cho dữ liệu cần khôi phục.

## Khi không dùng

> [!WARNING] > Không dùng `hashed` cho token OAuth, API key hoặc dữ liệu cần gửi lại provider.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Bảng tổng quan API / Attribute casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
