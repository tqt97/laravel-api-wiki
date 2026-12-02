---
id: catalog-01-eloquent-database-pagination-and-query-navigation-currentpage
title: currentPage()
summary: "Tra cứu currentPage(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, currentpage]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# currentPage()

## Bản chất

`currentPage()` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Tổng số và tính nhất quán / Paginator helpers**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$current = User::query()->paginate(25)->currentPage();
// Output: page number hiện tại từ resolver; không phải offset SQL.
```

**Bản chất.** `currentPage()` đọc page number theo page resolver/page name của offset paginator. Nó không phải số row đã skip và không thể suy ra từ cursor token.

**Khi dùng.** Dùng để render state của offset paginator; cursor request nên trả token thay vì giả lập số trang.


- `appends($key, $value)` / `withQueryString()`: giữ filter trong links; allowlist query params nếu không muốn mang tracking/token rác.
- `fragment('results')`: thêm URL fragment.
- `through($callback)`: biến đổi từng item paginator mà vẫn giữ metadata pagination.
- `onEachSide($count)`: số link trang lân cận cho `LengthAwarePaginator` view.
- `total()`, `lastPage()`, `currentPage()`, `perPage()`, `hasMorePages()`, `nextPageUrl()`: metadata tùy loại paginator; không phải object nào cũng có total/last page.
- `links()` / `linkCollection()`: render links hoặc trả data links cho API resource.

Nếu một request có nhiều offset paginator, đặt `pageName` khác nhau cho từng paginator để chúng không cùng đọc query key `page`.


Laravel xử lý hai query key độc lập; khi tự build nhiều paginator ngoài request resolver mặc định, truyền resolver/page name tường minh để không đọc nhầm trang.

> [!NOTE]
> Page number là offset state; cursor flow nên truyền cursor token thay vì giả lập page.

## Khi dùng

Dùng để render state của offset paginator; cursor request nên trả token thay vì giả lập số trang.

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
