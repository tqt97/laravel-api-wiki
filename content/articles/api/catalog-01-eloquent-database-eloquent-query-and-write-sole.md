---
id: catalog-01-eloquent-database-eloquent-query-and-write-sole
title: sole()
summary: "Tra cứu sole(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, sole]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# sole()

## Bản chất

`sole()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`find()` và `findOrFail()` / `firstOrFail()` và `sole()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$setting = Setting::query()->where('key', $key)->sole();
// Output: đúng một setting được trả về; thiếu hoặc có bản ghi thứ hai đều là lỗi.
```

**Bản chất.** `sole()` biểu đạt cardinality “exactly one”, nhưng không tự tạo unique constraint và có thể phải kiểm tra thêm row để phát hiện duplicate.

**Khi dùng.** Dùng khi duplicate là data corruption cần phát hiện sớm; dùng migration unique index nếu invariant phải được bảo vệ bền vững.

> [!NOTE]
> `sole()` biến duplicate thành lỗi đọc rõ ràng; thay bằng `first()` sẽ làm dữ liệu bất thường lọt qua và khó truy vết.

```php
$user = User::where('email', $email)->firstOrFail();
$setting = Setting::where('key', $key)->sole();
// Output: firstOrFail() chỉ yêu cầu có row; sole() fail nếu key có 0 hoặc nhiều hơn một row.
```

- `firstOrFail`: cần ít nhất một kết quả; nếu nhiều kết quả thì lấy kết quả đầu theo query.
- `sole`: kỳ vọng chính xác một kết quả; 0 hoặc nhiều hơn 1 sẽ phát sinh exception.
- Nếu cần tính duy nhất dữ liệu bền vững, tạo unique constraint trong database; `sole()` không thay thế constraint.

## Khi dùng

Dùng khi duplicate là data corruption cần phát hiện sớm; dùng migration unique index nếu invariant phải được bảo vệ bền vững.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`find()` và `findOrFail()` / `firstOrFail()` và `sole()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
