---
id: catalog-01-eloquent-database-eloquent-query-and-write-wherekey-id
title: whereKey($id)
summary: "Tra cứu whereKey($id): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, wherekey-id]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# whereKey($id)

## Bản chất

`whereKey($id)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`DB::transaction()` / Short-hand điều kiện của Builder**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$users = User::query()->whereKey([$firstId, $secondId])->get();
// Output: query dùng primary key do model khai báo, kể cả khi key không tên `id`.
```

**Bản chất.** `whereKey()` xây predicate theo primary key của model và nhận một key hoặc danh sách key. Nó không thêm tenant scope, authorization hoặc uniqueness guarantee.

**Khi dùng.** Dùng khi model có custom primary key hoặc muốn tránh hard-code tên cột; thêm policy/tenant predicate ở cùng query boundary.

> [!WARNING]
> `whereKey()` chỉ chứng minh record khớp primary key. Endpoint vẫn phải authorize từng record và không được coi việc key tồn tại là quyền truy cập.

## Khi dùng

Dùng khi model có custom primary key hoặc muốn tránh hard-code tên cột; thêm policy/tenant predicate ở cùng query boundary.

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
