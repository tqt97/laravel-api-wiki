---
id: catalog-01-eloquent-database-collections-and-streaming-pipethrough
title: pipeThrough([...])
summary: "Tra cứu pipeThrough([...]): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, pipethrough]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-filter, catalog-01-eloquent-database-collections-and-streaming-lazycollection]
updated: 2026-12-02
---
# pipeThrough([...])

## Bản chất

`pipeThrough([...])` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$result = collect($orders)->pipeThrough([
    fn (Collection $items) => $items->filter->is_public,
    fn (Collection $items) => $items->pluck('id')->all(),
]);
// Output: output của bước trước truyền vào bước sau; bước cuối có thể trả array.
```

**Bản chất.** `pipeThrough()` compose các callback tuần tự, nhưng không tự đảm bảo type giữa các bước.

**Khi dùng.** Dùng cho pipeline tái sử dụng có bước thuần; đặt tên bước hoặc DTO rõ nếu pipeline dài.

> [!NOTE]
> Mỗi callback phải nhận đúng shape của bước trước và trả shape mà bước sau yêu cầu; nếu callback 1 trả scalar thay vì Collection, callback 2 phải fail rõ ở unit test thay vì lỗi mơ hồ cuối pipeline.

## Khi dùng

Dùng cho pipeline tái sử dụng có bước thuần; đặt tên bước hoặc DTO rõ nếu pipeline dài.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [filter()](./catalog-01-eloquent-database-collections-and-streaming-filter)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Tra cứu đúng một phần tử / Biến đổi Collection hữu ích**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
