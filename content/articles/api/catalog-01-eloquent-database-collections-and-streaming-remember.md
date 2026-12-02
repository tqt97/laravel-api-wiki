---
id: catalog-01-eloquent-database-collections-and-streaming-remember
title: remember()
summary: "Tra cứu remember(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, remember]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# remember()

## Bản chất

`remember()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **LazyCollection và nguồn dữ liệu lớn / Vì sao chunk theo giá trị liền kề khác group theo key**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$source = LazyCollection::make(function (): Generator {
    yield from ['a', 'b', 'c'];
});

$replayable = $source->remember();
$firstPass = $replayable->take(2)->all();
$secondPass = $replayable->all();
// Output: item đã yield được cache để lần đọc sau dùng lại; cache tăng theo số item đã tiêu thụ.
```

**Bản chất.** `remember()` đặt một lớp cache trong memory trên `LazyCollection`, giúp replay các item đã được yield từ nguồn one-shot. Nó không tạo persistent cache và không làm nguồn bên ngoài trở nên idempotent.

**Khi dùng.** Dùng cho stream nhỏ cần đọc lại trong cùng process; không dùng cho export lớn hoặc worker sống lâu nếu số item không có bounded limit.

> [!WARNING]
> Hãy đo `memory_get_peak_usage()` khi replay một stream lớn; nếu memory tăng theo số item đã đọc, đó là semantics đúng của `remember()`, không phải lazy pipeline còn bounded.

```php
Order::query()
    ->where('status', 'pending')
    ->lazyById(500)
    ->each(function (Order $order): void {
        // Công việc cho từng hàng; không gom tất cả vào array.
    });
// Output: từng batch được đọc và xử lý tuần tự; bộ nhớ không giữ toàn bộ result.
```

Khi update cột dùng làm cursor, ưu tiên key bất biến khác hoặc kiểm tra kỹ semantics; điều kiện `OR` phải được nhóm trong closure để điều kiện key không làm lệch truy vấn.

## Khi dùng

Dùng cho stream nhỏ cần đọc lại trong cùng process; không dùng cho export lớn hoặc worker sống lâu nếu số item không có bounded limit.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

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
