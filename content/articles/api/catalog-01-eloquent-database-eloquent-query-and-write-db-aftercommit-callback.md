---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-aftercommit-callback
title: DB::afterCommit($callback)
summary: "Tra cứu DB::afterCommit($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-aftercommit-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::afterCommit($callback)

## Bản chất

`DB::afterCommit($callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFail()` — đính chính tên hàm / `DB::transaction()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function () use ($order): void {
    $order->save();
    DB::afterCommit(fn () => PublishOrderChanged::dispatch($order->getKey()));
});
// Output: callback chỉ được gọi sau commit thành công; rollback thì callback không chạy.
```

**Bản chất.** `afterCommit()` đăng ký callback gắn với transaction hiện hành. Callback chạy sau khi database commit, nên lỗi bên trong callback không thể rollback transaction đã hoàn tất.

**Khi dùng.** Dùng để phát signal/cache invalidation sau commit; dùng outbox khi cần durability/retry độc lập thay vì coi callback là exactly-once delivery.

> [!IMPORTANT]
> Đăng ký callback ngoài transaction không tạo guarantee “sau commit”. Test cả commit và exception/rollback, đồng thời kiểm tra callback không được phát khi transaction bị rollback.

## Khi dùng

Dùng để phát signal/cache invalidation sau commit; dùng outbox khi cần durability/retry độc lập thay vì coi callback là exactly-once delivery.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`createOrFail()` — đính chính tên hàm / `DB::transaction()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
