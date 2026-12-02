---
id: catalog-01-eloquent-database-collections-and-streaming-tapeach-callback
title: tapEach($callback)
summary: "Tra cứu tapEach($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, tapeach-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# tapEach($callback)

## Bản chất

`tapEach($callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$seen = [];
$result = LazyCollection::make([10, 20])
    ->tapEach(fn (int $value) => $seen[] = $value)
    ->take(1)
    ->all();
// Output: result = [10], seen = [10]
```

**Bản chất.** `tapEach()` gắn một callback quan sát vào lazy pipeline; callback chỉ chạy khi downstream thực sự yêu cầu item.

**Khi dùng.** Dùng cho progress counter hoặc debug nhẹ. Không dùng để gửi email, charge tiền hoặc ghi side effect không idempotent vì pipeline có thể không consume hết hoặc bị iterate lại.

> [!NOTE]
> Đặt `tapEach()` trước `take()` nghĩa là chỉ những item được lấy mới được tap; đặt sau `take()` sẽ giới hạn số item trước khi callback.

## Khi dùng

Dùng cho progress counter hoặc debug nhẹ. Không dùng để gửi email, charge tiền hoặc ghi side effect không idempotent vì pipeline có thể không consume hết hoặc bị iterate lại.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Biến đổi Collection hữu ích / LazyCollection và nguồn dữ liệu lớn**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
