---
id: catalog-01-eloquent-database-eloquent-query-and-write-incrementorcreate
title: incrementOrCreate()
summary: "Tra cứu incrementOrCreate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, incrementorcreate]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# incrementOrCreate()

## Bản chất

`incrementOrCreate()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$login = LoginStat::query()->incrementOrCreate(
    ['user_id' => $userId],
    'count',
    1,
);

// Output: incrementOrCreate trả model; counter được tăng hoặc row mới được tạo.
```

**Bản chất.** `incrementOrCreate()` tìm row theo attributes rồi tăng counter hoặc tạo row khi thiếu; kết quả là model có lifecycle của Eloquent.

**Khi dùng.** Dùng cho counter per business key khi schema có unique constraint bảo vệ việc tạo row cạnh tranh.


> [!NOTE]
> Counter không tự chống overflow, số âm hoặc duplicate business key; dùng unique/check constraint và xử lý audit/cache ngoài path này.

## Khi dùng

Dùng cho counter per business key khi schema có unique constraint bảo vệ việc tạo row cạnh tranh.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`createOrFirst()` / `updateOrCreate()` và `upsert()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
