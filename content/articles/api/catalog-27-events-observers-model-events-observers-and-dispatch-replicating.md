---
id: catalog-27-events-observers-model-events-observers-and-dispatch-replicating
title: replicating
summary: "Tra cứu replicating: semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, replicating]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# replicating

## Bản chất

`replicating` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Chọn đúng boundary / Model lifecycle events**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
static::retrieved(function (Invoice $invoice): void {
    Metrics::increment('invoice.retrieved');
});

static::replicating(function (Invoice $invoice): void {
    $invoice->setAttribute('number', null);
});

$copy = $invoice->replicate();
// Output: retrieved chạy khi model được hydrate; replicating chạy trước clone và chưa INSERT bản copy.
```

**Bản chất.** `retrieved` chạy khi Eloquent hydrate model từ query; `replicating` chạy trước `replicate()` tạo bản sao chưa persist. Cả hai không chứng minh model đã được lưu và không nên phát external side effect cho mỗi lần đọc/clone.

**Khi dùng.** Dùng `retrieved` cho instrumentation nhẹ, read metrics hoặc metadata nằm ngoài model state; tuyệt đối không set attribute persisted trong hook đọc. Dùng `replicating` cho chuẩn hóa field không được copy sang bản mới. Tránh query thêm trong `retrieved` vì list lớn sẽ tạo N+1.

> [!WARNING]
> Khi kiểm tra, query builder hydrate model mới phát `retrieved`, còn `toBase()`/raw query không có model event; `replicate()` chưa tạo row cho tới khi caller gọi `save()`. Không dùng hai hook này làm audit “đã ghi”.

## Khi dùng

Dùng `retrieved` cho instrumentation nhẹ, read metrics hoặc metadata nằm ngoài model state; tuyệt đối không set attribute persisted trong hook đọc. Dùng `replicating` cho chuẩn hóa field không được copy sang bản mới. Tránh query thêm trong `retrieved` vì list lớn sẽ tạo N+1.

## Khi không dùng

Cả hai không chứng minh model đã được lưu và không nên phát external side effect cho mỗi lần đọc/clone. Không dùng hai hook này làm audit “đã ghi”.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Chọn đúng boundary / Model lifecycle events**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
