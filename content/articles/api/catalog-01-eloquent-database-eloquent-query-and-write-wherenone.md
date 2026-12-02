---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherenone
title: whereNone
summary: "Tra cứu whereNone: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherenone]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereNone

## Bản chất

`whereNone` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()
    ->where('tenant_id', $tenantId)
    ->whereAny(['name', 'email'], 'like', "%{$term}%")
    ->get();
// Output: tenant predicate AND (name LIKE ... OR email LIKE ...); cột đến từ allowlist.
```

**Bản chất.** `whereAny()` tạo nhóm OR trên các cột, `whereAll()` tạo nhóm AND, còn `whereNone()` phủ định nhóm OR. Đây là query predicate, không phải validation hoặc full-text search.

**Khi dùng.** Dùng khi cùng một giá trị cần dò trên danh sách cột cố định; dùng full-text/search index nếu cần ranking, stemming hoặc scale lớn.


- `whereAny([...], operator, value)` tạo nhóm OR: khớp ít nhất một cột.
- `whereAll([...], operator, value)` tạo nhóm AND: mọi cột đều phải khớp.
- `whereNone([...], operator, value)` phủ định nhóm OR: không cột nào khớp.

Các helper tự nhóm điều kiện cột trong ngoặc; điều kiện tenant/authorization bên ngoài tiếp tục kết hợp bằng AND. Chỉ lấy danh sách cột từ allowlist cố định—PDO bind value chứ không bind identifier. `LIKE` wildcard `%`/`_` có semantics riêng, nên quyết định rõ người dùng được phép wildcard hay phải escape theo database/driver.

`whereNone` cần chú ý SQL three-valued logic: nếu một cột nullable là `NULL`, biểu thức `column LIKE ...` là UNKNOWN; `NOT (A OR B)` có thể cũng thành UNKNOWN và row bị loại khỏi kết quả. Nếu nghiệp vụ muốn coi null là “không match”, biểu đạt policy tường minh (ví dụ `whereNull`/`COALESCE`) và kiểm tra SQL/EXPLAIN trên driver mục tiêu.

> [!WARNING]
> Không nhận danh sách column từ request. Binding chỉ bảo vệ value; dynamic identifier phải đi qua allowlist.

## Khi dùng

Dùng khi cùng một giá trị cần dò trên danh sách cột cố định; dùng full-text/search index nếu cần ranking, stemming hoặc scale lớn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
