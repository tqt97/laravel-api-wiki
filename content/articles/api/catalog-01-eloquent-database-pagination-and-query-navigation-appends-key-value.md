---
id: catalog-01-eloquent-database-pagination-and-query-navigation-appends-key-value
title: appends($key, $value)
summary: "Tra cứu appends($key, $value): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, appends-key-value]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# appends($key, $value)

## Bản chất

`appends($key, $value)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$page = User::query()->paginate(25)->appends('status', 'active');
// Output: link trang kế giữ status=active.
```

**Bản chất.** `appends()` thêm một cặp query parameter vào URL của paginator; nó không thay đổi query đã chạy và không tự lọc dữ liệu nhạy cảm.

**Khi dùng.** Dùng để giữ một filter hoặc sort state đã allowlist trong link trang; nếu cần nhiều tham số có cấu trúc, chuẩn hóa chúng trước khi append.

> [!NOTE]
> Chỉ append query parameter đã allowlist; URL là dữ liệu có thể bị log/cache/browser lưu lại.

## Khi dùng

Dùng để giữ một filter hoặc sort state đã allowlist trong link trang; nếu cần nhiều tham số có cấu trúc, chuẩn hóa chúng trước khi append.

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
