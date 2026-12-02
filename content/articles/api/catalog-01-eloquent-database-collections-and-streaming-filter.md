---
id: catalog-01-eloquent-database-collections-and-streaming-filter
title: filter()
summary: "Tra cứu filter(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/collections-and-streaming.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, filter]
related: [catalog-01-eloquent-database-collections-and-streaming-collection, catalog-01-eloquent-database-collections-and-streaming-lazycollection, catalog-01-eloquent-database-collections-and-streaming-first]
updated: 2026-12-02
---
# filter()

## Bản chất

`filter()` là API được tách riêng từ bài **Collection, LazyCollection và truy vấn theo lô**. Context nguồn: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$visible = collect($posts)->filter(
    fn (Post $post) => $post->published_at !== null && $post->is_public,
)->values();
// Output: chỉ giữ item callback trả truthy; key cũ được giữ cho tới khi values().
```

**Bản chất.** `filter()` chạy predicate trong PHP và giữ key gốc; nó không phải SQL WHERE và không gọi model authorization.

**Khi dùng.** Dùng cho logic presentation/domain sau khi đã load đúng tập; dùng `where()`/scope ở Builder nếu điều kiện có thể đẩy xuống database.

> [!NOTE]
> Nếu pipeline bị iterate lại, predicate có thể chạy lại trên cùng item; giữ callback thuần vì side effect sẽ bị nhân đôi.

## Khi dùng

Dùng cho logic presentation/domain sau khi đã load đúng tập; dùng `where()`/scope ở Builder nếu điều kiện có thể đẩy xuống database.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [Collection](./catalog-01-eloquent-database-collections-and-streaming-collection)
- [LazyCollection](./catalog-01-eloquent-database-collections-and-streaming-lazycollection)
- [first()](./catalog-01-eloquent-database-collections-and-streaming-first)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/collections-and-streaming.md`.
- Bài nguồn: **Collection, LazyCollection và truy vấn theo lô**; context: **Bảng tổng quan API / Chọn đúng nơi chạy phép biến đổi**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
