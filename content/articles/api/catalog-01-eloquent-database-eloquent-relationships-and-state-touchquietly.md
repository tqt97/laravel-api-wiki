---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-touchquietly
title: touchQuietly()
summary: "Tra cứu touchQuietly(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, touchquietly]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# touchQuietly()

## Bản chất

`touchQuietly()` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
$comment->touchQuietly();
// Output: timestamps của model được cập nhật mà không phát model events.
```

**Bản chất.** `touchQuietly()` chỉ quiet việc cập nhật timestamp; nó không quiet các thao tác khác và không làm write atomic.

**Khi dùng.** Dùng cho heartbeat/freshness metadata khi đã có replacement invalidation. `touchQuietly()` đổi timestamp nhưng không phát observer; cache/search phụ thuộc `updated_at` phải được cập nhật bằng path riêng.

> [!NOTE]
> `touchQuietly()` chỉ đổi timestamp; dùng nó để che domain mutation sẽ bỏ qua observer audit/cache/index mà hệ thống có thể đang phụ thuộc.

## Khi dùng

Dùng cho heartbeat/freshness metadata khi đã có replacement invalidation. `touchQuietly()` đổi timestamp nhưng không phát observer; cache/search phụ thuộc `updated_at` phải được cập nhật bằng path riêng.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [whereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas)
- [with()](./catalog-01-eloquent-database-eloquent-relationships-and-state-with)
- [withWhereHas()](./catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/01-eloquent-database/eloquent-relationships-and-state.md`.
- Bài nguồn: **Eloquent: quan hệ, pivot và trạng thái model**; context: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
