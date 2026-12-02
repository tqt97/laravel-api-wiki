---
id: catalog-01-eloquent-database-eloquent-query-and-write-db-afterrollback-callback
title: DB::afterRollBack($callback)
summary: "Tra cứu DB::afterRollBack($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, db-afterrollback-callback]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# DB::afterRollBack($callback)

## Bản chất

`DB::afterRollBack($callback)` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`createOrFail()` — đính chính tên hàm / `DB::transaction()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
DB::transaction(function (): void {
    DB::afterRollBack(fn () => logger()->notice('transaction rolled back'));
    throw new RuntimeException('abort');
});
// Output: callback rollback được gọi khi transaction thất bại; dữ liệu đã commit trước đó không bị hoàn tác.
```

**Bản chất.** `afterRollBack()` đăng ký cleanup/notification cho transaction scope hiện hành khi rollback xảy ra. Nó không phải compensation cho side effect đã gửi ra ngoài database.

**Khi dùng.** Dùng để dọn state tạm trong process hoặc phát metric rollback; không dùng để “undo” email, HTTP request hoặc file đã ghi.

> [!WARNING]
> Cleanup callback có thể chạy trong failure path và bản thân nó có thể lỗi; giữ callback nhỏ, idempotent và không chứa side effect không thể retry.

> [!NOTE]
> `attempts` chỉ nên xử lý deadlock/serialization failure. Khi kiểm tra, cùng transaction replay không tạo thêm row, event hoặc provider call; side effect phải nằm sau commit/outbox.

## Khi dùng

Dùng để dọn state tạm trong process hoặc phát metric rollback; không dùng để “undo” email, HTTP request hoặc file đã ghi.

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
