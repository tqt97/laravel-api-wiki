---
id: catalog-01-eloquent-database-eloquent-relationships-and-state-model-withouttouchingon-user-class-callback
title: Model::withoutTouchingOn([User::class], $callback)
summary: "Tra cứu Model::withoutTouchingOn([User::class], $callback): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Eloquent & Database
language: PHP
source: Laravel Framework 13.x / api-catalog/01-eloquent-database/eloquent-relationships-and-state.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, eloquent-database, model-withouttouchingon-user-class-callback]
related: [catalog-01-eloquent-database-eloquent-relationships-and-state-wherehas, catalog-01-eloquent-database-eloquent-relationships-and-state-with, catalog-01-eloquent-database-eloquent-relationships-and-state-withwherehas]
updated: 2026-12-02
---
# Model::withoutTouchingOn([User::class], $callback)

## Bản chất

`Model::withoutTouchingOn([User::class], $callback)` là API được tách riêng từ bài **Eloquent: quan hệ, pivot và trạng thái model**. Context nguồn: **Lưu graph quan hệ: `push()` và transaction boundary / Ghi yên lặng và event semantics**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
Model::withoutTouchingOn([User::class], function () use ($comment): void {
    $comment->save();
});
// Output: quan hệ touch tới User bị tắt trong callback; child vẫn được save.
```

**Bản chất.** API giới hạn việc tự động cập nhật timestamp của parent model trong một scope cụ thể; nó không tắt toàn bộ model event.

**Khi dùng.** Dùng cho import/batch khi parent timestamp churn không mang ý nghĩa; phải có chiến lược cache invalidation riêng nếu cần.

> [!NOTE]
> Scope chỉ có hiệu lực trong callback; không giả định nó ảnh hưởng request/worker khác.

## Khi dùng

Dùng cho import/batch khi parent timestamp churn không mang ý nghĩa; phải có chiến lược cache invalidation riêng nếu cần.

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
