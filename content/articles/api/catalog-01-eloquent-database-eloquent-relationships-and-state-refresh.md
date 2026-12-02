---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-refresh
title: refresh()
summary: "Tra cứu refresh(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, refresh]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# refresh()

## Bản chất

`refresh()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`belongsToMany` và pivot lifecycle / `fresh()` và `refresh()`**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->refresh();
// Output: chính instance được hydrate lại; dirty attributes và relation đã load được thay thế.
```

**Bản chất.** `refresh()` query lại rồi mutate chính instance; dirty attribute chưa save có thể bị ghi đè và relation đã loaded được nạp lại.

**Khi dùng.** Dùng khi caller đang giữ reference tới chính model và cần thay state tại chỗ; mọi thay đổi chưa save sẽ bị mất.

> [!WARNING]
> `refresh()` có thể xóa dirty state trong memory; nếu object được dùng lại ở nhiều caller, phải xác định rõ caller nào được phép nhận state mới trước khi refresh.

## Khi dùng

Dùng khi caller đang giữ reference tới chính model và cần thay state tại chỗ; mọi thay đổi chưa save sẽ bị mất.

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
