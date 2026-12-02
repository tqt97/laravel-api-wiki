---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-replicate
title: replicate()
summary: "Tra cứu replicate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, replicate]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# replicate()

## Bản chất

`replicate()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Dirty tracking: attribute đã đổi hay đã lưu / `replicate()` và clone bản ghi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$copy = $product->replicate(['sku', 'created_at']);
$copy->name .= ' (copy)';
$copy->save();
// Output: row mới không chứa primary key/fields bị except.
```

**Bản chất.** `replicate()` tạo model mới chưa lưu, sao chép attributes được phép và bỏ các khóa/timestamps mặc định theo semantics của framework; có thể truyền danh sách cần loại trừ. Đây không phải deep clone graph: relations không tự nhân bản.

**Khi dùng.** Dùng để clone draft/template; loại identity, unique key và foreign key không nên sao chép mù trước khi save.



> [!NOTE]
> Clone có thể mang theo business key/foreign key; danh sách except phải được review cùng unique constraint.

## Khi dùng

Dùng để clone draft/template; loại identity, unique key và foreign key không nên sao chép mù trước khi save.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Dirty tracking: attribute đã đổi hay đã lưu / `replicate()` và clone bản ghi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
