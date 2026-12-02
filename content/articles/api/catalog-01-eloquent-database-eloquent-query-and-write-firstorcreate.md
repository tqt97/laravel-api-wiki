---
id: catalog-01-eloquent-database-eloquent-query-and-write-firstorcreate
title: firstOrCreate()
summary: "Tra cứu firstOrCreate(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, firstorcreate]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# firstOrCreate()

## Bản chất

`firstOrCreate()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`firstOrFail()` và `sole()` / `firstOrNew()` và `firstOrCreate()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$record = WebhookReceipt::query()->firstOrCreate(
    ['provider' => $provider, 'event_id' => $eventId],
    ['payload' => $payload],
);
// Output: trả row đã có hoặc row vừa insert; unique index bảo vệ duplicate.
```

**Bản chất.** `firstOrCreate()` đọc trước rồi tạo khi thiếu; values không được dùng để update row đã tồn tại.

**Khi dùng.** Dùng cho create-if-absent có business key rõ; cần xử lý soft delete/global scope và unique conflict theo nghiệp vụ.

> [!NOTE]
> `firstOrCreate()` gom read/create thành convenience flow nhưng không thay thế unique index, transaction hoặc idempotency key khi request có thể retry/cạnh tranh.

```php
$draft = Draft::firstOrNew(['external_id' => $id]); // thiếu thì object chưa lưu
$record = WebhookReceipt::firstOrCreate(
    ['provider' => $provider, 'event_id' => $eventId],
    ['payload' => $payload],
);
// Output: draft chưa persist; receipt được insert nếu business key chưa tồn tại.
```

- `firstOrNew`: truy vấn; thiếu thì khởi tạo model trong memory, không insert.
- `firstOrCreate`: truy vấn; thiếu thì tạo và lưu model.
- Laravel 13 triển khai `firstOrCreate()` bằng cách đọc trước rồi gọi `createOrFirst()`; nếu insert gặp unique violation, Laravel tìm lại row theo attributes trên write connection. Unique index vẫn là điều kiện bắt buộc để bảo vệ race; nếu conflict đến từ unique key khác hoặc row bị global scope che khuất (ví dụ soft delete), thao tác có thể ném lại exception.
- `firstOrNew()` chỉ đọc rồi khởi tạo object; chưa lưu và không có cơ chế giải quyết race khi object được save sau đó.
- `values` có thể là `Closure` trả về array: tiện để chỉ tính default khi cần tạo/cập nhật. Closure có thể vẫn chạy trong cuộc đua insert dù request khác thắng; riêng `updateOrCreate()` trên nhánh đua có thể đánh giá closure lần nữa để cập nhật row vừa tìm thấy. Giữ closure thuần/idempotent, không sinh token một lần hoặc gọi dịch vụ ngoài bên trong.

```php
$receipt = WebhookReceipt::firstOrCreate(
    ['provider' => $provider, 'event_id' => $eventId],
    fn () => ['payload_hash' => hash('sha256', $rawBody)],
);
// Output: default closure chỉ phục vụ nhánh create; row hiện hữu không bị overwrite.
```

## Khi dùng

Dùng cho create-if-absent có business key rõ; cần xử lý soft delete/global scope và unique conflict theo nghiệp vụ.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`firstOrFail()` và `sole()` / `firstOrNew()` và `firstOrCreate()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
