---
id: catalog-01-eloquent-database-eloquent-query-and-write-when-value-callback-default
title: when($value, $callback, $default)
summary: "Tra cứu when($value, $callback, $default): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, when-value-callback-default]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# when($value, $callback, $default)

## Bản chất

`when($value, $callback, $default)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`DB::transaction()` / Short-hand điều kiện của Builder**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$query = User::query()->when(
    $term !== null,
    fn ($query) => $query->whereLike('name', "%{$term}%"),
);
// Output: callback filter chỉ chạy khi điều kiện boolean là true; Builder vẫn được trả để chain tiếp.
```

**Bản chất.** `when()` chọn callback chính hoặc callback mặc định theo truthiness của `$value`, rồi trả tiếp giá trị do callback trả về. Nó không tự validate input và không biến identifier động thành an toàn.

**Khi dùng.** Dùng cho filter tùy chọn đơn giản; dùng `if` khi nhánh có side effect, nhiều bước hoặc cần kiểm soát kiểu trả về rõ hơn.

> [!NOTE]
> `0`, `'0'` và chuỗi rỗng là falsey. Nếu đó là input hợp lệ, truyền điều kiện tường minh như `$term !== null` và viết test cho cả null/empty/zero.

## Khi dùng

Dùng cho filter tùy chọn đơn giản; dùng `if` khi nhánh có side effect, nhiều bước hoặc cần kiểm soát kiểu trả về rõ hơn.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`DB::transaction()` / Short-hand điều kiện của Builder**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
