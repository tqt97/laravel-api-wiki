---
id: catalog-01-eloquent-database-pagination-and-query-navigation-oneachside-count
title: onEachSide($count)
summary: "Tra cứu onEachSide($count): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, oneachside-count]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# onEachSide($count)

## Bản chất

`onEachSide($count)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$links = User::query()->paginate(25)->onEachSide(2)->links();
// Output: view links hiển thị thêm hai trang mỗi phía; không đổi query result.
```

**Bản chất.** `onEachSide()` chỉ điều chỉnh số link trang lân cận mà view pagination render. Nó không đổi per-page, offset, total hoặc query plan.

**Khi dùng.** Dùng khi điều chỉnh số link hiển thị ở view; không giải quyết offset cost hay số query.

> [!NOTE]
> Thay `onEachSide()` chỉ đổi số anchor được render, không đổi `COUNT(*)`, `OFFSET` hay page query. Nếu chỉ đổi cửa sổ link, benchmark query phải giữ nguyên.

## Khi dùng

Dùng khi điều chỉnh số link hiển thị ở view; không giải quyết offset cost hay số query.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [paginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage)
- [COUNT(*)](./catalog-01-eloquent-database-pagination-and-query-navigation-count)
- [simplePaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Tổng số và tính nhất quán / Paginator helpers**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
