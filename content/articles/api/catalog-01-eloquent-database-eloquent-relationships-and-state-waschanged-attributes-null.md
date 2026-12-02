---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-waschanged-attributes-null
title: wasChanged($attributes = null)
summary: "Tra cứu wasChanged($attributes = null): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, waschanged-attributes-null]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# wasChanged($attributes = null)

## Bản chất

`wasChanged($attributes = null)` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->status = 'paid';
$order->save();
$changed = $order->wasChanged('status');
// Output: true nếu lần save gần nhất thực sự thay status; không phải audit history của mọi lần save.
```

**Bản chất.** `wasChanged()` đọc change set của lần save gần nhất sau khi Eloquent đồng bộ model state. Nó phản ánh lifecycle hiện tại, không lưu lịch sử lâu dài và không chứng minh transaction đã commit ở connection khác.

**Khi dùng.** Dùng trong observer/after-save để quyết định side effect theo field thật sự đổi; dùng audit/event log nếu cần truy vấn lịch sử.

> [!NOTE]
> Gọi sau một lần save khác có thể thay đổi kết quả. Assertion phải đặt ngay sau persistence event cần quan sát, không dùng giá trị này ở request khác.

## Khi dùng

Dùng trong observer/after-save để quyết định side effect theo field thật sự đổi; dùng audit/event log nếu cần truy vấn lịch sử.

## Khi không dùng

Assertion phải đặt ngay sau persistence event cần quan sát, không dùng giá trị này ở request khác.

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
