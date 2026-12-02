---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-getprevious-key-null
title: getPrevious($key = null)
summary: "Tra cứu getPrevious($key = null): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, getprevious-key-null]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# getPrevious($key = null)

## Bản chất

`getPrevious($key = null)` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->status = 'paid';
$order->save();
$previous = $order->getPrevious('status');
// Output: giá trị status ngay trước lần save gần nhất; không phải lịch sử thay đổi lâu dài.
```

**Bản chất.** `getPrevious()` đọc snapshot attribute trước lần save gần nhất sau khi Eloquent cập nhật dirty/original state. Nó phục vụ so sánh lifecycle ngắn hạn trong memory.

**Khi dùng.** Dùng trong observer để tạo diff hoặc quyết định transition; dùng audit table/event log nếu cần truy vấn lịch sử sau request.

> [!NOTE]
> Gọi sau một lần save khác có thể cho snapshot khác. Test observer ngay tại lifecycle cần dùng và không serialize `getPrevious()` như một audit record bền vững.

## Khi dùng

Dùng trong observer để tạo diff hoặc quyết định transition; dùng audit table/event log nếu cần truy vấn lịch sử sau request.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
