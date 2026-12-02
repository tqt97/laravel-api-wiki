---
id: catalog-27-events-observers-model-events-observers-and-dispatch-withoutevents
title: withoutEvents()
summary: "Tra cứu withoutEvents(): semantics, cách dùng, giới hạn và failure mode."
category: Laravel / Events & Observers
language: PHP
source: Laravel Framework 13.x / api-catalog/27-events-observers/model-events-observers-and-dispatch.md
version: Laravel 13.44.1
level: intermediate
tags: [laravel, api-catalog, events-observers, withoutevents]
related: [catalog-27-events-observers-model-events-observers-and-dispatch-creating, catalog-27-events-observers-model-events-observers-and-dispatch-created, catalog-27-events-observers-model-events-observers-and-dispatch-updating]
updated: 2026-12-02
---
# withoutEvents()

## Bản chất

`withoutEvents()` là API được tách riêng từ bài **Model events, observers và dispatch**. Context nguồn: **Model lifecycle events / Observer và quiet mode**. Bài này chỉ tập trung vào interface của API, receiver và các điều kiện cần để dùng đúng.

```php
User::withoutEvents(function (): void {
    User::query()
        ->where('tenant_id', $tenantId)
        ->update(['legacy_flag' => false]);
});

// Output: events bị tắt trong scope callback; mọi listener phụ thuộc model event cũng bị bỏ qua.
```

**Bản chất.** `withoutEvents()` có scope rộng hơn `saveQuietly()`, bao phủ model operations trong callback. Đây là opt-out lifecycle, không phải optimization vô hại.

**Khi dùng.** Chỉ dùng khi inventory được observer/listener và replacement path đã xử lý audit/index/cache. Scope callback phải ngắn; không để service/user input quyết định bật quiet mode.

> [!IMPORTANT]
> Quiet mode có thể làm mất invariant vận hành dù SQL vẫn thành công. Luôn ghi lý do và hậu quả trong maintenance code.

> [!WARNING]
> Scope test phải chứng minh event bị tắt chỉ trong callback; operation sau callback phải dispatch bình thường, nếu không event suppression đã rò ra ngoài scope.

## Khi dùng

Chỉ dùng khi inventory được observer/listener và replacement path đã xử lý audit/index/cache. Scope callback phải ngắn; không để service/user input quyết định bật quiet mode.

## Khi không dùng

Không dùng API này chỉ vì tên gần giống một receiver khác; hãy kiểm tra owner, version, driver, failure mode và side effect trước khi áp dụng.

## API liên quan

- [creating](./catalog-27-events-observers-model-events-observers-and-dispatch-creating)
- [created](./catalog-27-events-observers-model-events-observers-and-dispatch-created)
- [updating](./catalog-27-events-observers-model-events-observers-and-dispatch-updating)

## Nguồn và kiểm chứng

- Nguồn catalog: `api-catalog/27-events-observers/model-events-observers-and-dispatch.md`.
- Bài nguồn: **Model events, observers và dispatch**; context: **Model lifecycle events / Observer và quiet mode**.
- Nền tảng catalog: Laravel 13.44.1, framework branch `13.x`, đối chiếu ngày 2026-11-29.
- Snippet được giữ từ catalog và chưa chạy trong ứng dụng này, trừ khi bài ghi rõ bằng chứng runtime.
- Link tương đối tới topic/catalog đã được loại khỏi web app; official HTTP/HTTPS links được giữ lại.
