---
id: catalog-01-eloquent-database-eloquent-query-and-write-create
title: create()
summary: "Tra cứu create(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, create]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# create()

## Bản chất

`create()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = User::create(['name' => $name]);
// Output: User đã được persist hoặc exception từ mass-assignment/database lifecycle.
```

**Bản chất.** `create()` mass-assign attributes, instantiate model và gọi save qua Eloquent lifecycle. Kết quả là model đã tồn tại hoặc exception theo nguyên nhân; đây không phải transaction boundary cho các ghi liên quan.

**Khi dùng.** Dùng khi cần tạo một model qua mass-assignment và muốn events/casts/accessors chạy như persistence thông thường; dùng `fill()` + `saveOrFail()` nếu cần biểu đạt rõ failure contract.

> [!NOTE]
> `create()` vẫn chịu mass-assignment, nên attributes ngoài `$fillable` có thể bị discard/throw tùy strictness. Assertion phải kiểm tra cả row được tạo và event/observer side effect nếu workflow phụ thuộc chúng.

## Khi dùng

Dùng khi cần tạo một model qua mass-assignment và muốn events/casts/accessors chạy như persistence thông thường; dùng `fill()` + `saveOrFail()` nếu cần biểu đạt rõ failure contract.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
