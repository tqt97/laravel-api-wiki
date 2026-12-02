---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-attribute-make
title: Attribute::make
summary: "Tra cứu Attribute::make: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, attribute-make]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# Attribute::make

## Bản chất

`Attribute::make` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Attribute casts / Accessor và mutator**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Database\Eloquent\Casts\Attribute;

protected function displayName(): Attribute
{
    return Attribute::make(
        get: fn (?string $value) => trim((string) $value),
        set: fn (string $value) => ['display_name' => trim($value)],
    );
}

$user->display_name = '  Linh  ';
$user->save();
// Output: giá trị lưu đã trim; đọc attribute trả về representation đã chuẩn hóa.
```

**Bản chất.** `Attribute::make` định nghĩa get/set ở model boundary. Accessor có thể chạy khi serialize, còn mutator có thể chạy trong mass assignment.

**Khi dùng.** Dùng cho representation hoặc normalization cục bộ; đưa validation nhiều field, authorization, query và external I/O ra use case/service.

> [!NOTE]
> Accessor chạy hàng nghìn lần trong list/serializer có thể tạo chi phí lớn; không gọi service hoặc query ẩn trong accessor.

## Khi dùng

Dùng cho representation hoặc normalization cục bộ; đưa validation nhiều field, authorization, query và external I/O ra use case/service.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [array](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array)
- [AsArrayObject](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject)
- [AsCollection](./catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md`.
- Bài nguồn: **Eloquent: casts, accessors, scopes và query hooks**; context: **Attribute casts / Accessor và mutator**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
