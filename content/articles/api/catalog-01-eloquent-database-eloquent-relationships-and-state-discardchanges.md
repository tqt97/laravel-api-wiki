---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-discardchanges
title: discardChanges()
summary: "Tra cứu discardChanges(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, discardchanges]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# discardChanges()

## Bản chất

`discardChanges()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`fresh()` và `refresh()` / Dirty tracking: attribute đã đổi hay đã lưu**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$order->status = 'cancelled';
$order->discardChanges();
// Output: status trở về original snapshot chưa lưu; database không bị ghi và không rollback commit cũ.
```

**Bản chất.** `discardChanges()` phục hồi các attribute chưa lưu theo original snapshot của model hiện tại. Nó chỉ thao tác object PHP, không mở transaction và không đọc lại database.

**Khi dùng.** Dùng để hủy form edit hoặc bỏ mutation trước khi save; dùng `refresh()`/`fresh()` nếu cần lấy lại state database sau khi có thay đổi từ process khác.

> [!WARNING]
> Sau khi transaction đã commit, `discardChanges()` không thể undo dữ liệu. Đừng dùng nó thay optimistic locking, transaction rollback hoặc compensation workflow.

Dirty tracking không phải optimistic locking. Hai request cùng sửa một hàng vẫn có thể ghi đè nhau nếu không có version column/conditional update/lock.

## Khi dùng

Dùng để hủy form edit hoặc bỏ mutation trước khi save; dùng `refresh()`/`fresh()` nếu cần lấy lại state database sau khi có thay đổi từ process khác.

## Khi không dùng

Đừng dùng nó thay optimistic locking, transaction rollback hoặc compensation workflow.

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
