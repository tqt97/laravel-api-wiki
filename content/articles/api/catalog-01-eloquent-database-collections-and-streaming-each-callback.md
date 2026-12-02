---
id: catalog-01-eloquent-database-collections-and-streaming-each-callback
title: each($callback)
summary: "Tra cứu each($callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, each-callback]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# each($callback)

## Bản chất

`each($callback)` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **LazyCollection và nguồn dữ liệu lớn / Vì sao chunk theo giá trị liền kề khác group theo key**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$seen = [];
collect(['new', 'paid'])->each(function (string $status) use (&$seen): void {
    $seen[] = $status;
});
// Output: callback chạy ngay cho toàn bộ item; $seen === ['new', 'paid'] và method trả lại collection.
```

**Bản chất.** `each()` là terminal iteration eager trên Collection; callback chạy trong lượt gọi hiện tại và collection được trả lại để tiếp tục chain. Với `LazyCollection`, việc gọi terminal này bắt đầu tiêu thụ nguồn.

**Khi dùng.** Dùng cho side effect đã được giới hạn và idempotent trên tập đã materialize; dùng `tapEach()` nếu muốn side effect chỉ chạy theo lượng item consumer thực sự lấy.

> [!WARNING]
> Retry hoặc gọi lại `each()` sẽ lặp side effect. Không đặt thanh toán/gửi notification không idempotent trong callback nếu không có deduplication key.

`remember()` cho phép đọc lại LazyCollection bằng cách cache các item đã yield. Đây là cache trong memory theo số item đã đi qua: tiện khi nguồn chỉ đọc được một lần nhưng cần replay tập nhỏ, còn với export lớn có thể phá mục tiêu tiết kiệm memory của lazy pipeline. Đừng nhầm với `Cache::remember()` vốn lưu giá trị trong cache store.

## Khi dùng

Dùng cho side effect đã được giới hạn và idempotent trên tập đã materialize; dùng `tapEach()` nếu muốn side effect chỉ chạy theo lượng item consumer thực sự lấy.

## Khi không dùng

Đừng nhầm với `Cache::remember()` vốn lưu giá trị trong cache store.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **LazyCollection và nguồn dữ liệu lớn / Vì sao chunk theo giá trị liền kề khác group theo key**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
