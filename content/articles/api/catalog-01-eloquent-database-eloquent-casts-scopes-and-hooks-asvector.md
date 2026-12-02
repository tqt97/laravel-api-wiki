---
id: catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asvector
title: AsVector
summary: "Tra cứu AsVector: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-casts-scopes-and-hooks.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, asvector]
related: [catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-array, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-asarrayobject, catalog-01-eloquent-database-eloquent-casts-scopes-and-hooks-ascollection]
updated: 2026-12-02
---
# AsVector

## Bản chất

`AsVector` là API được tách riêng từ bài **Eloquent: casts, accessors, scopes và query hooks**. Context nguồn: **Bảng tổng quan API / Attribute casts**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
use Illuminate\Database\Eloquent\Casts\AsVector;

protected function casts(): array
{
    return ['embedding' => AsVector::class];
}

$document->embedding = [0.12, -0.04, 0.88];
$document->save();
// Output: vector được ghi/đọc theo vector representation; dimension phải khớp column/index.
```

**Bản chất.** `AsVector` chỉ chuyển representation giữa PHP và vector column. Nó không tạo embedding, normalize vector hay quyết định metric similarity.

**Khi dùng.** Dùng khi database và index đã hỗ trợ vector, dimension là invariant của domain và query layer đã thống nhất metric.

> [!IMPORTANT]
> Kiểm tra đồng thời dimension của embedding provider, column, index và query. Array hợp lệ về PHP vẫn có thể bị database từ chối hoặc cho similarity sai.

## Khi dùng

Dùng khi database và index đã hỗ trợ vector, dimension là invariant của domain và query layer đã thống nhất metric.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
