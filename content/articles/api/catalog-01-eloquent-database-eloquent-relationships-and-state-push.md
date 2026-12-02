---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-push
title: push()
summary: "Tra cứu push(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, push]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# push()

## Bản chất

`push()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **`replicate()` và clone bản ghi / Lưu graph quan hệ: `push()` và transaction boundary**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$post->comments->each(fn (Comment $comment) => $comment->markAsReviewed());
$post->push();
// Output: model và relation đã load được lưu đệ quy; relation chưa load không tự xuất hiện.
```

**Bản chất.** `push()` save model gốc và các relation đã được load trong graph; nó không tự phát hiện mọi relation chưa load và không phải bulk writer.

**Khi dùng.** Dùng cho graph nhỏ đã load đầy đủ và bọc transaction; không dùng như bulk persistence cho collection lớn.

> [!NOTE]
> `push()` chỉ đi qua graph relation đã load; không dùng để chứng minh toàn bộ aggregate đã được persist atomic.

## Khi dùng

Dùng cho graph nhỏ đã load đầy đủ và bọc transaction; không dùng như bulk persistence cho collection lớn.

## Khi không dùng

> [!NOTE] > `push()` chỉ đi qua graph relation đã load; không dùng để chứng minh toàn bộ aggregate đã được persist atomic.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **`replicate()` và clone bản ghi / Lưu graph quan hệ: `push()` và transaction boundary**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
