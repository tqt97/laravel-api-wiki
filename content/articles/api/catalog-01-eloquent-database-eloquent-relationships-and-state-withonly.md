---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-withonly
title: withOnly()
summary: "Tra cứu withOnly(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, withonly]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# withOnly()

## Bản chất

`withOnly()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Truy vấn tồn tại quan hệ và eager load cùng điều kiện / Eager loading có điều kiện và morph**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$books = Book::query()->withOnly('genre')->get();
// Output: chỉ genre được eager load; các relation trong $with bị loại bỏ.
```

**Bản chất.** `withOnly()` thay toàn bộ eager-load mặc định bằng danh sách được chỉ định; relation ngoài danh sách sẽ không được preload.

**Khi dùng.** Dùng khi muốn whitelist relation cho query; kiểm tra serializer không truy cập relation ngoài danh sách.


Nếu model khai báo `$with` để luôn eager load, query cụ thể có thể bỏ một relation bằng `without()` hoặc thay toàn bộ danh sách mặc định bằng `withOnly()`. Đây là cách hữu ích cho export/list endpoint cần query shape rõ:


Dù `withOnly()` giúp query shape rõ và giảm memory, serializer/view phía sau không nên truy cập dynamic property ngoài allowlist rồi gây lazy load/N+1.


Khi giới hạn cột relation, vẫn phải chọn khóa cần cho việc ghép model (primary/foreign keys phù hợp). `load()` tải lại relation theo yêu cầu; `loadMissing()` chỉ tải khi chưa có trong trạng thái loaded. Với `morphTo`, `loadMorph` cho phép khai báo nested relations theo từng concrete type.

Đừng nhầm relation đã loaded với relation có đầy đủ dữ liệu: constrained eager load có thể chỉ chứa một phần các hàng. Tên relation vẫn được đánh dấu loaded; logic tiếp theo không nên suy ra đó là toàn bộ tập dữ liệu.

> [!NOTE]
> `withOnly()` thay toàn bộ `$with`; relation mà resource ngầm truy cập sẽ gây lazy load hoặc strictness violation.

## Khi dùng

Dùng khi muốn whitelist relation cho query; kiểm tra serializer không truy cập relation ngoài danh sách.

## Khi không dùng

Đây là cách hữu ích cho export/list endpoint cần query shape rõ: Dù `withOnly()` giúp query shape rõ và giảm memory, serializer/view phía sau không nên truy cập dynamic property ngoài allowlist rồi gây lazy load/N+1. Đừng nhầm relation đã loaded với relation có đầy đủ dữ liệu: constrained eager load có thể chỉ chứa một phần các hàng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Truy vấn tồn tại quan hệ và eager load cùng điều kiện / Eager loading có điều kiện và morph**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
