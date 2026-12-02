---
id: catalog-01-eloquent-database-pagination-and-query-navigation-cursorpaginate-perpage
title: cursorPaginate($perPage)
summary: "Tra cứu cursorPaginate($perPage): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/pagination-and-query-navigation.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, cursorpaginate-perpage]
related: [catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage, catalog-01-eloquent-database-pagination-and-query-navigation-count, catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage]
updated: 2026-12-02
---
# cursorPaginate($perPage)

## Bản chất

`cursorPaginate($perPage)` là API được tách riêng từ bài **Pagination và điều hướng tập kết quả**. Context nguồn: **Bảng tổng quan API / Ba chiến lược pagination**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()->orderBy('id')->cursorPaginate(25);
// Output: CursorPaginator dùng cursor token; cần order unique và ổn định.
```

**Bản chất.** `cursorPaginate()` mã hóa vị trí của hàng cuối theo các cột order để query trang kế tiếp bằng điều kiện keyset. Tập order phải ổn định, non-null và có tie-breaker đủ phân biệt.

**Khi dùng.** Dùng cho feed lớn cần token ổn định; vẫn có thể eager load relation, nhưng phải kiểm soát query shape và payload của từng page.

> [!WARNING]
> Các cột order phải non-null và có tie-breaker duy nhất. Nếu thay order/filter sau khi phát cursor, client phải nhận token không hợp lệ rõ ràng thay vì âm thầm lặp hoặc mất item.


| API | Query chính | Metadata | Phù hợp | Chi phí/giới hạn |
| --- | --- | --- | --- | --- |
| `paginate($perPage)` | `LIMIT/OFFSET` + `COUNT(*)` | Tổng hàng, trang cuối | UI cần tổng số và nhảy trang | Count có thể đắt; offset sâu chậm và dễ trượt khi có insert/delete |
| `simplePaginate($perPage)` | `LIMIT/OFFSET`, thường lấy thêm một hàng để biết còn tiếp | Previous/next | Feed đơn giản, không cần tổng | Vẫn offset; không có total/last page |
| `cursorPaginate($perPage)` | So sánh theo ordered columns | Cursor trước/sau | Bảng lớn, duyệt liên tục, ổn định hơn offset | Không nhảy tùy ý đến trang; cần order/index phù hợp và cột order phân biệt |


Cursor pagination không tự làm query rẻ: filter và thứ tự vẫn cần index phù hợp. Nếu cột sort thay đổi trong lúc client phân trang, một row có thể xuất hiện ở trang khác hoặc bị bỏ qua; chọn cột sort gần như bất biến cho feed dài.

Không truyền thẳng `per_page` từ request vào query. Validate kiểu số và chặn cả giá trị nhỏ nhất/lớn nhất; nếu không, client có thể yêu cầu một trang khổng lồ gây áp lực memory, DB và response serialization:


Luôn áp authorization/tenant scope trước khi paginate. Giới hạn kích thước trang không thay thế giới hạn độ phức tạp của filter/sort; chỉ cho phép sort key đã allowlist và bảo đảm index khớp workload.

> [!NOTE]
> Cursor không có total/last page; nếu client cần nhảy trang hoặc hiển thị tổng, đó là lý do chọn offset paginator thay vì chỉ thêm metadata giả.

## Khi dùng

Dùng cho feed lớn cần token ổn định; vẫn có thể eager load relation, nhưng phải kiểm soát query shape và payload của từng page.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [paginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-paginate-perpage)
- [COUNT(*)](./catalog-01-eloquent-database-pagination-and-query-navigation-count)
- [simplePaginate($perPage)](./catalog-01-eloquent-database-pagination-and-query-navigation-simplepaginate-perpage)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/pagination-and-query-navigation.md`.
- Bài nguồn: **Pagination và điều hướng tập kết quả**; context: **Bảng tổng quan API / Ba chiến lược pagination**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
