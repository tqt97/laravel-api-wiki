---
id: catalog-01-eloquent-database-eloquent-query-and-write-chunkbyid-size-callback
title: chunkById($size, $callback)
summary: "Tra cứu chunkById($size, $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, chunkbyid-size-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# chunkById($size, $callback)

## Bản chất

`chunkById($size, $callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
User::query()->where('active', true)->chunkById(500, function ($users): void {
    foreach ($users as $user) $user->updateQuietly(['processed_at' => now()]);
});
// Output: callback nhận từng batch theo key; không phải một snapshot transaction.
```

**Bản chất.** `chunkById()` tạo nhiều query theo key và đưa từng batch vào callback; batch sau không phải snapshot của batch trước.

**Khi dùng.** Dùng cho batch mutation theo primary/key ổn định; không update chính cursor column nếu muốn tránh bỏ sót.

> [!NOTE]
> Callback có thể retry và dataset có thể thay đổi giữa batch; không coi `chunkById()` là snapshot.

## Khi dùng

Dùng cho batch mutation theo primary/key ổn định; không update chính cursor column nếu muốn tránh bỏ sót.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **Đọc scalar và nhiều result set ở tầng Connection / Bulk write và xử lý nhiều hàng**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
