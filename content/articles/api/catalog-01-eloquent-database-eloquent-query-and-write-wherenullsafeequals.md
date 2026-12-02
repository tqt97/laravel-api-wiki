---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherenullsafeequals
title: whereNullSafeEquals
summary: "Tra cứu whereNullSafeEquals: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherenullsafeequals]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereNullSafeEquals

## Bản chất

`whereNullSafeEquals` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Eager loading và quan hệ / Query Builder nâng cao: lateral join, JSON và full-text**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$events = Event::query()
    ->whereNullSafeEquals('dedupe_key', $incomingKey)
    ->get();
// Output: NULL khớp NULL; các giá trị non-null dùng semantics equality của driver.
```

**Bản chất.** `whereNullSafeEquals()` biểu đạt equality trong đó hai phía `NULL` được coi là bằng nhau, thay vì để SQL trả UNKNOWN khi một vế null. Đây là semantics của predicate, không phải cast dữ liệu.

**Khi dùng.** Dùng cho dedup/filter nullable khi “cùng không có giá trị” là trạng thái hợp lệ; nếu NULL nghĩa là “bỏ qua filter”, hãy dùng điều kiện query khác.


`whereNullSafeEquals`/`orWhereNullSafeEquals` coi `NULL` bằng `NULL`, khác phép so sánh SQL thông thường vốn cho kết quả UNKNOWN khi một vế null. Hữu ích khi tham số lọc được phép null; vẫn phải validate/authorize ý nghĩa “không có IP”. Cú pháp được grammar chuyển theo driver, nên xác minh trên engine mục tiêu.

> [!NOTE]
> Test cả bốn trường hợp null/non-null; grammar và optimizer của driver có thể tạo SQL khác nhau.

## Khi dùng

Dùng cho dedup/filter nullable khi “cùng không có giá trị” là trạng thái hợp lệ; nếu NULL nghĩa là “bỏ qua filter”, hãy dùng điều kiện query khác.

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
