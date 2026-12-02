---
id: catalog-01-eloquent-database-eloquent-query-and-write-createorfirst
title: createOrFirst()
summary: "Tra cứu createOrFirst(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-query-and-write.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, createorfirst]
related: [catalog-01-eloquent-database-eloquent-query-and-write-find, catalog-01-eloquent-database-eloquent-query-and-write-findorfail, catalog-01-eloquent-database-eloquent-query-and-write-firstorfail]
updated: 2026-12-02
---
# createOrFirst()

## Bản chất

`createOrFirst()` là API được tách riêng từ bài **Eloquent: truy vấn và ghi dữ liệu**. Context nguồn: **`firstOrNew()` và `firstOrCreate()` / `createOrFirst()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$receipt = WebhookReceipt::query()->createOrFirst(
    ['provider' => 'stripe', 'event_id' => $eventId],
    ['payload' => $payload],
);
// Output: row vừa tạo hoặc row hiện hữu; unique index phải bảo vệ cặp provider/event_id.
```

**Bản chất.** Ở các version có API này, `createOrFirst()` thử tạo trước rồi khi gặp unique constraint violation sẽ tìm bản ghi đã có theo attributes. Dùng cho create-if-absent với unique key được database bảo vệ; không thay thế cho thiết kế idempotency đầy đủ.

**Khi dùng.** Dùng cho create-if-absent khi business key đã có unique constraint và muốn tận dụng create-first để giảm read-before-write. Không dùng để update row hiện hữu hoặc thay thế idempotency key cho side effect ngoài database.


Không nhầm `createOrFirst` với `createOrFail`: đây không phải hai cách viết tương đương.

> [!NOTE]
> Khi kiểm tra, concurrent insert cùng business key chỉ tạo một row và request còn lại đọc đúng row đó; conflict từ index khác, deadlock hoặc lỗi connection phải được ném ra thay vì bị coi là duplicate hợp lệ.

## Khi dùng

Dùng cho create-if-absent khi business key đã có unique constraint và muốn tận dụng create-first để giảm read-before-write. Không dùng để update row hiện hữu hoặc thay thế idempotency key cho side effect ngoài database.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [find()](./catalog-01-eloquent-database-eloquent-query-and-write-find)
- [findOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-findorfail)
- [firstOrFail()](./catalog-01-eloquent-database-eloquent-query-and-write-firstorfail)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-query-and-write.md`.
- Bài nguồn: **Eloquent: truy vấn và ghi dữ liệu**; context: **`firstOrNew()` và `firstOrCreate()` / `createOrFirst()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
