---
id: catalog-01-eloquent-database-eloquent-query-and-write-updateorfail
title: updateOrFail()
summary: "Tra cứu updateOrFail(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, updateorfail]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# updateOrFail()

## Bản chất

`updateOrFail()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user->name = $name;
$user->saveOrFail();
// Output: instance được ghi hoặc exception; transaction scope chỉ bao phủ thao tác model này.
```

**Bản chất.** Các method instance này ném exception khi persistence thất bại và cung cấp transaction boundary cho một thao tác model; chúng không biến nhiều ghi liên quan thành atomic workflow.

**Khi dùng.** Dùng khi caller muốn failure hiện rõ thay vì kiểm tra bool; dùng `DB::transaction()` khi cùng use case có nhiều model hoặc side effect sau commit.

> [!NOTE]
> `updateOrFail()` vẫn chịu mass-assignment rules của `update()`. Test lỗi ở child/audit record để chứng minh transaction boundary rộng hơn nếu nghiệp vụ yêu cầu all-or-nothing.

## Khi dùng

Dùng khi caller muốn failure hiện rõ thay vì kiểm tra bool; dùng `DB::transaction()` khi cùng use case có nhiều model hoặc side effect sau commit.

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
