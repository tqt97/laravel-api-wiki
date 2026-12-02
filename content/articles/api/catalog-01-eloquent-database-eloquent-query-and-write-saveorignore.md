---
id: catalog-01-eloquent-database-eloquent-query-and-write-saveorignore
title: saveOrIgnore()
summary: "Tra cứu saveOrIgnore(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, saveorignore]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# saveOrIgnore()

## Bản chất

`saveOrIgnore()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`updateOrCreate()` và `upsert()` / `createOrFail()` — đính chính tên hàm**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$user = new User(['email' => $email, 'name' => $name]);
$inserted = $user->saveOrIgnore();
// Output: true khi insert thành công; false khi unique conflict được bỏ qua.
// Lỗi connection, permission hoặc constraint khác vẫn phải được xử lý.
```

**Bản chất.** `saveOrIgnore()` là insert-ignore ở persistence boundary; nó không update row đã tồn tại và không trả canonical model cho caller.

**Khi dùng.** Dùng khi duplicate là kết quả hợp lệ của best-effort insert; không dùng để che lỗi schema, lỗi kết nối hoặc payload không hợp lệ.

> [!IMPORTANT]
> Unique index phải tồn tại ở database. `false` chỉ cho biết save path không tạo row; event/observer có thể hủy save, vì vậy không suy ra chắc chắn đó là duplicate nếu cần phân biệt nguyên nhân. Nếu cần trả row hiện hữu, dùng flow lookup/create phù hợp.


Nếu cần tìm-or-create, chọn `firstOrCreate`/`createOrFirst` theo version và unique index. Nếu cần validate trước khi tạo, dùng validation/domain rules rõ ràng. Đừng tự đặt method `createOrFail` rồi ngầm định nó có transaction nếu implementation không làm vậy.

## Khi dùng

Dùng khi duplicate là kết quả hợp lệ của best-effort insert; không dùng để che lỗi schema, lỗi kết nối hoặc payload không hợp lệ.

## Khi không dùng

Đừng tự đặt method `createOrFail` rồi ngầm định nó có transaction nếu implementation không làm vậy.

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
