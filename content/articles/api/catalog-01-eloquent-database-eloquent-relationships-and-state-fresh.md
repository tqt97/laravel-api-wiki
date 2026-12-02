---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-fresh
title: fresh()
summary: "Tra cứu fresh(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, fresh]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# fresh()

## Bản chất

`fresh()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`belongsToMany` và pivot lifecycle / `fresh()` và `refresh()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$fresh = $order->fresh(['items']);
// Output: instance mới từ database hoặc null nếu row đã bị xóa; object cũ không đổi.
```

**Bản chất.** `fresh()` query lại database và trả một instance mới; object cũ, dirty state và reference của caller vẫn giữ nguyên.

**Khi dùng.** Dùng khi cần snapshot độc lập để so sánh before/after hoặc serialize lại state; không xem instance mới là bản sao an toàn để insert nếu chưa loại bỏ identity, unique key và foreign key phù hợp.

> [!NOTE]
> Nếu các caller đang giữ cùng instance, dùng `refresh()` hoặc truyền object mới rõ ràng; `fresh()` không cập nhật reference cũ.

## Khi dùng

Dùng khi cần snapshot độc lập để so sánh before/after hoặc serialize lại state; không xem instance mới là bản sao an toàn để insert nếu chưa loại bỏ identity, unique key và foreign key phù hợp.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`belongsToMany` và pivot lifecycle / `fresh()` và `refresh()`**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
