---
id: catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage
title: paginate($perPage)
summary: "Tra cứu paginate($perPage): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, paginate-perpage]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage]
updated: 2026-12-02
---
# paginate($perPage)

## Bản chất

`paginate($perPage)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Bảng tổng quan API / Ba chiến lược pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()->orderBy('id')->paginate(25);
// Output: LengthAwarePaginator có total, lastPage và links; thường thêm COUNT query.
```

**Bản chất.** `paginate()` dùng offset pagination và thực hiện count để dựng `LengthAwarePaginator`. Query lấy trang và query count là hai bước riêng, nên total không phải snapshot tuyệt đối nếu dữ liệu thay đổi giữa hai bước.

**Khi dùng.** Dùng khi client cần tổng số và số trang; order phải có tie-breaker ổn định.

> [!IMPORTANT]
> Count query và page query phải giữ cùng filter/tenant scope. Nếu insert/delete giữa hai query làm total và item page lệch nhau, đó là trade-off nhất quán của offset pagination chứ không phải lỗi của view.

> [!NOTE]
> `paginate()` chạy thêm count để tạo total; đây là điểm khác biệt chính so với `simplePaginate()`.

## Khi dùng

Dùng khi client cần tổng số và số trang; order phải có tie-breaker ổn định.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [COUNT(*)](./catalog-01-eloquent-database-pagination-and-query-navigation-count)
- [simplePaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage)
- [cursorPaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Bảng tổng quan API / Ba chiến lược pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
