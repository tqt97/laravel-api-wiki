---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array
title: array
summary: "Tra cứu array: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, array]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection]
updated: 2026-12-02
---
# array

## Bản chất

`array` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function casts(): array
{
    return [
        'metadata' => 'array',
    ];
}

$order->metadata = ['source' => 'import'];
$order->save();
// Output: metadata đọc về array và được serialize lại thành JSON khi lưu.
```

**Bản chất.** Cast `array` giải mã JSON thành array PHP và serialize array về JSON khi ghi. Nó không biến nested mutation thành một object có API mutable riêng.

**Khi dùng.** Chọn `array` cho payload đọc/ghi đơn giản và khi có thể gán lại toàn bộ attribute sau khi biến đổi.

> [!NOTE]
> Nếu code mutate nested value trực tiếp, hãy kiểm tra dirty state sau đó; với invariant SQL `NULL`, JSON `null` và key không tồn tại, cần assertion riêng cho từng trạng thái.

> [!WARNING]
> JSON `null` và SQL `NULL` không luôn có cùng semantics. Chốt representation trước khi dùng `whereNull`, unique index hoặc partial index.

## Khi dùng

Chọn `array` cho payload đọc/ghi đơn giản và khi có thể gán lại toàn bộ attribute sau khi biến đổi.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)
- [AsEnumCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Bảng tổng quan API / Attribute casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
