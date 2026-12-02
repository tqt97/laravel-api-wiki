---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject
title: AsArrayObject
summary: "Tra cứu AsArrayObject: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, asarrayobject]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection]
updated: 2026-12-02
---
# AsArrayObject

## Bản chất

`AsArrayObject` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
protected function casts(): array
{
    return ['options' => AsArrayObject::class];
}

$order->options['priority'] = 'high';
$order->save();
// Output: options được hydrate thành ArrayObject; nested mutation được Eloquent theo dõi để serialize khi lưu.
```

**Bản chất.** `AsArrayObject` bọc JSON array trong object mutable, phù hợp với thao tác thay đổi từng key mà không cần tạo lại toàn bộ array. Nó vẫn lưu dữ liệu theo JSON, không phải một value object domain tự validate.

**Khi dùng.** Dùng khi cần cú pháp mutation trực tiếp và dirty tracking cho nested value; dùng `array` nếu muốn boundary dữ liệu thuần PHP rõ ràng hơn.

> [!NOTE]
> Sau `$model->options['key'] = $value`, cần kiểm tra cả `isDirty('options')` trước save và JSON đọc lại sau save; nếu không cần mutation trực tiếp, `array` ít gây nhầm hơn.

## Khi dùng

Dùng khi cần cú pháp mutation trực tiếp và dirty tracking cho nested value; dùng `array` nếu muốn boundary dữ liệu thuần PHP rõ ràng hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)
- [AsEnumCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asenumcollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Bảng tổng quan API / Attribute casts**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
